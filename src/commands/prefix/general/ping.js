const Embed = require('../../../utils/embedBuilder');

module.exports = {
  name: 'ping',
  aliases: ['latency'],
  description: 'Verificar a latência do bot',
  category: 'general',
  cooldown: 3,
  guildOnly: false,

  async execute(message) {
    const sent = await message.channel.send({ embeds: [Embed.info({ description: 'Verificando ping...' })] });

    const roundtrip = sent.createdTimestamp - message.createdTimestamp;
    const wsLatency = message.client.ws.ping;

    const embed = Embed.info({
      title: 'Pong!',
      fields: [
        { name: 'Ida e Volta', value: `\`${roundtrip}ms\``, inline: true },
        { name: 'WebSocket', value: `\`${wsLatency}ms\``, inline: true },
      ],
    });

    await sent.edit({ embeds: [embed] });
  },
};
