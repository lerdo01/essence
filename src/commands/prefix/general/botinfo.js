const Embed = require('../../../utils/embedBuilder');

module.exports = {
  name: 'botinfo',
  aliases: ['bi', 'info'],
  description: 'Exibir informações do bot',
  category: 'general',
  cooldown: 5,
  guildOnly: false,

  async execute(message) {
    const { client } = message;
    const uptime = formatUptime(client.uptime);

    const embed = Embed.custom({
      title: client.user.tag,
      thumbnail: client.user.displayAvatarURL({ size: 256 }),
      fields: [
        { name: 'Servidores', value: `${client.guilds.cache.size}`, inline: true },
        { name: 'Usuários', value: `${client.users.cache.size}`, inline: true },
        { name: 'Uptime', value: uptime, inline: true },
        { name: 'Ping', value: `\`${client.ws.ping}ms\``, inline: true },
        { name: 'Node.js', value: process.version, inline: true },
        { name: 'Discord.js', value: `v${require('discord.js').version}`, inline: true },
        { name: 'Memória', value: `${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`, inline: true },
      ],
      footer: { text: `Solicitado por ${message.author.tag}` },
    });

    await message.reply({ embeds: [embed] });
  },
};

function formatUptime(ms) {
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
