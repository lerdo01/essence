const { Events } = require('discord.js');
const Logger = require('../utils/logger');
const config = require('../config');

module.exports = {
  name: Events.MessageCreate,
  once: false,
  async execute(message) {
    if (message.author.bot || !message.guild) return;

    const prefix = config.prefix;
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = message.client.prefixCommands.get(commandName);
    if (!command) return;

    // Guild-only check
    if (command.guildOnly && !message.guild) {
      return message.reply({ content: 'Este comando só pode ser usado em um servidor.' });
    }

    // Cooldown check
    if (command.cooldown) {
      const Cooldowns = require('../utils/cooldowns');
      const cooldownKey = `${message.author.id}:${command.name}`;
      const remaining = Cooldowns.check(cooldownKey, command.cooldown);

      if (remaining > 0) {
        return message.reply({
          content: `Aguarde ${remaining.toFixed(1)}s antes de usar este comando novamente.`,
        });
      }
    }

    // Permission check
    if (command.permissions && message.member) {
      const PermissionUtils = require('../utils/permissions');
      if (!PermissionUtils.hasPermission(message.member, command.permissions)) {
        return PermissionUtils.sendNoPermission(message.channel, command.permissions);
      }
    }

    try {
      Logger.command(`${message.author.tag} used ${prefix}${commandName} in ${message.guild.name}`);
      await command.execute(message, args);
    } catch (error) {
      Logger.error(`Error executing ${prefix}${commandName}: ${error.message}`);
      message.reply({ content: 'Ocorreu um erro ao executar este comando.' }).catch(() => {});
    }
  },
};
