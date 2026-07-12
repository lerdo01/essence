const { SlashCommandBuilder } = require('discord.js');
const Embed = require('../../../utils/embedBuilder');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Verificar a latência do bot'),

  async execute(interaction) {
    const sent = await interaction.deferReply({ fetchReply: true });

    const roundtrip = sent.createdTimestamp - interaction.createdTimestamp;
    const wsLatency = interaction.client.ws.ping;

    const embed = Embed.info({
      title: 'Pong!',
      fields: [
        { name: 'Ida e Volta', value: `\`${roundtrip}ms\``, inline: true },
        { name: 'WebSocket', value: `\`${wsLatency}ms\``, inline: true },
      ],
    });

    await interaction.editReply({ embeds: [embed] });
  },
};
