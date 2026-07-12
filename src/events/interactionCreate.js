const { Events } = require('discord.js');
const Logger = require('../utils/logger');
const config = require('../config');

module.exports = {
  name: Events.InteractionCreate,
  once: false,
  async execute(interaction) {
    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.slashCommands.get(interaction.commandName);
    if (!command) return;

    // Cooldown check
    if (command.cooldown) {
      const Cooldowns = require('../utils/cooldowns');
      const cooldownKey = `${interaction.user.id}:${interaction.commandName}`;
      const remaining = Cooldowns.check(cooldownKey, command.cooldown);

      if (remaining > 0) {
        return interaction.reply({
          content: `Aguarde ${remaining.toFixed(1)}s antes de usar este comando novamente.`,
          ephemeral: true,
        });
      }
    }

    try {
      Logger.command(`${interaction.user.tag} used /${interaction.commandName} in ${interaction.guild?.name || 'DM'}`);
      await command.execute(interaction);
    } catch (error) {
      Logger.error(`Error executing /${interaction.commandName}: ${error.message}`);

      const reply = {
        content: 'Ocorreu um erro ao executar este comando.',
        ephemeral: true,
      };

      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(reply).catch(() => {});
      } else {
        await interaction.reply(reply).catch(() => {});
      }
    }
  },
};
