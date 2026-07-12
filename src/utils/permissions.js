const { PermissionFlagsBits } = require('discord.js');

class PermissionUtils {
  static hasPermission(member, permissions) {
    if (!member) return false;
    if (member.permissions.has(PermissionFlagsBits.Administrator)) return true;
    return member.permissions.has(permissions);
  }

  static isOwner(userId) {
    const { owners } = require('../config');
    return owners.includes(userId);
  }

  static checkGuildOnly(interaction, isPrefix = false) {
    if (isPrefix) {
      return interaction.guild !== null;
    }
    return interaction.inGuild;
  }

  static async sendNoPermission(channel, permissionName) {
    const Embed = require('./embedBuilder');
    const embed = Embed.error({
      title: 'Sem Permissão',
      description: `Você precisa da permissão \`${permissionName}\` para usar este comando.`,
    });
    return channel.send({ embeds: [embed] });
  }
}

module.exports = PermissionUtils;
