const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const Embed = require('../../../utils/embedBuilder');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Expulsar um membro do servidor')
    .addUserOption(option => option.setName('target').setDescription('O membro a ser expulso').setRequired(true))
    .addStringOption(option => option.setName('reason').setDescription('Motivo da expulsão'))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('target');
    const reason = interaction.options.getString('reason') || 'Nenhum motivo fornecido';

    if (!target) {
      return interaction.reply({ embeds: [Embed.error({ description: 'Usuário não encontrado neste servidor.' })], ephemeral: true });
    }

    if (!target.kickable) {
      return interaction.reply({ embeds: [Embed.error({ description: 'Não consigo expulsar este usuário. Ele pode ter um cargo superior ao meu.' })], ephemeral: true });
    }

    if (target.id === interaction.user.id) {
      return interaction.reply({ embeds: [Embed.error({ description: 'Você não pode expulsar a si mesmo.' })], ephemeral: true });
    }

    await target.kick(reason);

    const embed = Embed.success({
      title: 'Membro Expulso',
      fields: [
        { name: 'Usuário', value: `${target.user.tag} (${target.id})`, inline: true },
        { name: 'Moderador', value: `${interaction.user.tag}`, inline: true },
        { name: 'Motivo', value: reason },
      ],
    });

    await interaction.reply({ embeds: [embed] });
  },
};
