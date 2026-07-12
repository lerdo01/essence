const Embed = require('../../../utils/embedBuilder');
const config = require('../../../config');

module.exports = {
  name: 'serverinfo',
  aliases: ['server', 'si'],
  description: 'Exibir informações sobre este servidor',
  category: 'general',
  cooldown: 5,
  guildOnly: true,

  async execute(message) {
    const { guild } = message;
    await guild.fetch();

    const embed = Embed.custom({
      title: guild.name,
      thumbnail: guild.iconURL({ size: 256 }),
      color: '#5865F2',
      fields: [
        { name: 'Dono', value: `<@${guild.ownerId}>`, inline: true },
        { name: 'Membros', value: `${guild.memberCount}`, inline: true },
        { name: 'Canais', value: `${guild.channels.cache.size}`, inline: true },
        { name: 'Cargos', value: `${guild.roles.cache.size}`, inline: true },
        { name: 'Emojis', value: `${guild.emojis.cache.size}`, inline: true },
        { name: 'Boosts', value: `${guild.premiumSubscriptionCount || 0}`, inline: true },
        { name: 'Criado em', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:R>`, inline: true },
        { name: 'Verificação', value: `${guild.verificationLevel}`, inline: true },
        { name: 'ID', value: guild.id, inline: true },
      ],
      footer: { text: `Solicitado por ${message.author.tag}` },
    });

    await message.reply({ embeds: [embed] });
  },
};
