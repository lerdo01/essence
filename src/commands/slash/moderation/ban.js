const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const Embed = require('../../../utils/embedBuilder');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Banir um membro do servidor')
    .addUserOption(option => option.setName('target').setDescription('O membro a ser banido').setRequired(true))
    .addStringOption(option => option.setName('reason').setDescription('Motivo do banimento'))
    .addIntegerOption(option => option.setName('days').setDescription('Dias de mensagens para deletar (0-7)').setMinValue(0).setMaxValue(7))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('target');
    const reason = interaction.options.getString('reason') || 'Nenhum motivo fornecido';

    if (!target) {
      return interaction.reply({ embeds: [Embed.error({ description: 'Usuário não encontrado neste servidor.' })], ephemeral: true });
    }

    if (!target.bannable) {
      return interaction.reply({ embeds: [Embed.error({ description: 'Não consigo banir este usuário. Ele pode ter um cargo superior ao meu.' })], ephemeral: true });
    }

    if (target.id === interaction.user.id) {
      return interaction.reply({ embeds: [Embed.error({ description: 'Você não pode banir a si mesmo.' })], ephemeral: true });
    }

    await target.ban({ deleteMessageSeconds: days * 86400, reason });

    const embed = Embed.success({
      title: 'Membro Banido',
      fields: [
        { name: 'Usuário', value: `${target.user.tag} (${target.id})`, inline: true },
        { name: 'Moderador', value: `${interaction.user.tag}`, inline: true },
        { name: 'Motivo', value: reason },
        { name: 'Mensagens Deletadas', value: `${days} dia(s)`, inline: true },
      ],
    });

    await interaction.reply({ embeds: [embed] });
  },
};
