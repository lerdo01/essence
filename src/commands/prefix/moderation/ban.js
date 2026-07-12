const { PermissionFlagsBits } = require('discord.js');
const Embed = require('../../../utils/embedBuilder');

module.exports = {
  name: 'ban',
  aliases: [],
  description: 'Banir um membro do servidor',
  category: 'moderation',
  cooldown: 5,
  guildOnly: true,
  permissions: PermissionFlagsBits.BanMembers,

  async execute(message, args) {
    const target = message.mentions.members.first();

    if (!target) {
      return message.reply({ embeds: [Embed.error({ description: 'Mencione um usuário para banir.' })] });
    }

    if (!target.bannable) {
      return message.reply({ embeds: [Embed.error({ description: 'Não consigo banir este usuário. Ele pode ter um cargo superior ao meu.' })] });
    }

    if (target.id === message.author.id) {
      return message.reply({ embeds: [Embed.error({ description: 'Você não pode banir a si mesmo.' })] });
    }

    const reason = args.slice(1).join(' ') || 'Nenhum motivo fornecido';
    await target.ban({ reason });

    const embed = Embed.success({
      title: 'Membro Banido',
      fields: [
        { name: 'Usuário', value: `${target.user.tag} (${target.id})`, inline: true },
        { name: 'Moderador', value: `${message.author.tag}`, inline: true },
        { name: 'Motivo', value: reason },
      ],
    });

    await message.reply({ embeds: [embed] });
  },
};
