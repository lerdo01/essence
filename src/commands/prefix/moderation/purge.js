const { PermissionFlagsBits } = require('discord.js');
const Embed = require('../../../utils/embedBuilder');

module.exports = {
  name: 'purge',
  aliases: ['clear'],
  description: 'Deletar múltiplas mensagens de um canal',
  category: 'moderation',
  cooldown: 5,
  guildOnly: true,
  permissions: PermissionFlagsBits.ManageMessages,

  async execute(message, args) {
    const amount = parseInt(args[0]);

    if (!amount || amount < 1 || amount > 100) {
      return message.reply({ embeds: [Embed.error({ description: 'Forneça um número entre 1 e 100.' })] });
    }

    let messages = await message.channel.messages.fetch({ limit: amount });
    messages = messages.filter(m => m.createdTimestamp > Date.now() - 14 * 24 * 60 * 60 * 1000);

    const deleted = await message.channel.bulkDelete(messages, true);

    const embed = Embed.success({
      title: 'Mensagens Limpas',
      description: `Deletada(s) **${deleted.size}** mensagem(ns).`,
    });

    await message.reply({ embeds: [embed] });
  },
};
