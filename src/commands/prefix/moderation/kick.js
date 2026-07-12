const { PermissionFlagsBits } = require('discord.js');
const Embed = require('../../../utils/embedBuilder');

module.exports = {
  name: 'kick',
  aliases: [],
  description: 'Expulsar um membro do servidor',
  category: 'moderation',
  cooldown: 5,
  guildOnly: true,
  permissions: PermissionFlagsBits.KickMembers,

  async execute(message, args) {
    const target = message.mentions.members.first();

    if (!target) {
      return message.reply({ embeds: [Embed.error({ description: 'Mencione um usuário para expulsar.' })] });
    }

    if (!target.kickable) {
      return message.reply({ embeds: [Embed.error({ description: 'Não consigo expulsar este usuário. Ele pode ter um cargo superior ao meu.' })] });
    }

    if (target.id === message.author.id) {
      return message.reply({ embeds: [Embed.error({ description: 'Você não pode expulsar a si mesmo.' })] });
    }

    const reason = args.slice(1).join(' ') || 'Nenhum motivo fornecido';
    await target.kick(reason);

    const embed = Embed.success({
      title: 'Membro Expulso',
      fields: [
        { name: 'Usuário', value: `${target.user.tag} (${target.id})`, inline: true },
        { name: 'Moderador', value: `${message.author.tag}`, inline: true },
        { name: 'Motivo', value: reason },
      ],
    });

    await message.reply({ embeds: [embed] });
  },
};
