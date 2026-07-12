const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const Embed = require('../../../utils/embedBuilder');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('purge')
    .setDescription('Deletar múltiplas mensagens de um canal')
    .addIntegerOption(option => option.setName('amount').setDescription('Número de mensagens a deletar (1-100)').setRequired(true).setMinValue(1).setMaxValue(100))
    .addUserOption(option => option.setName('target').setDescription('Deletar apenas mensagens deste usuário'))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const amount = interaction.options.getInteger('amount');
    const target = interaction.options.getUser('target');

    await interaction.deferReply({ ephemeral: true });

    const fetchOptions = { limit: amount };
    if (target) fetchOptions.before = interaction.id;

    let messages = await interaction.channel.messages.fetch(fetchOptions);

    if (target) {
      messages = messages.filter(m => m.author.id === target.id);
    }

    messages = messages.filter(m => m.createdTimestamp > Date.now() - 14 * 24 * 60 * 60 * 1000);

    const deleted = await interaction.channel.bulkDelete(messages, true);

    const embed = Embed.success({
      title: 'Mensagens Limpas',
      description: `Deletada(s) **${deleted.size}** mensagem(ns).${target ? ` (de ${target.tag})` : ''}`,
    });

    await interaction.editReply({ embeds: [embed] });
  },
};
