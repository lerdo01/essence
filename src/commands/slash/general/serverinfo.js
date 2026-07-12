const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const Embed = require('../../../utils/embedBuilder');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('Exibir informações sobre este servidor'),

  async execute(interaction) {
    const { guild } = interaction;
    if (!guild) {
      return interaction.reply({ embeds: [Embed.error({ description: 'Este comando só pode ser usado em um servidor.' })], ephemeral: true });
    }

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
      footer: { text: `Solicitado por ${interaction.user.tag}` },
    });

    await interaction.reply({ embeds: [embed] });
  },
};
