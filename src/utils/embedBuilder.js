const { EmbedBuilder } = require('discord.js');
const config = require('../config');

class Embed {
  static success(options = {}) {
    return new EmbedBuilder()
      .setColor('#57F287')
      .setTitle(options.title || 'Sucesso')
      .setDescription(options.description || '')
      .setTimestamp(options.timestamp !== false ? new Date() : null);
  }

  static error(options = {}) {
    return new EmbedBuilder()
      .setColor('#ED4245')
      .setTitle(options.title || 'Erro')
      .setDescription(options.description || '')
      .setTimestamp(options.timestamp !== false ? new Date() : null);
  }

  static info(options = {}) {
    return new EmbedBuilder()
      .setColor(config.embedColor)
      .setTitle(options.title || 'Info')
      .setDescription(options.description || '')
      .setTimestamp(options.timestamp !== false ? new Date() : null);
  }

  static warning(options = {}) {
    return new EmbedBuilder()
      .setColor('#FEE75C')
      .setTitle(options.title || 'Aviso')
      .setDescription(options.description || '')
      .setTimestamp(options.timestamp !== false ? new Date() : null);
  }

  static custom(options = {}) {
    return new EmbedBuilder()
      .setColor(options.color || config.embedColor)
      .setTitle(options.title || null)
      .setDescription(options.description || null)
      .setAuthor(options.author ? { name: options.author.name, iconURL: options.author.icon, url: options.author.url } : null)
      .setThumbnail(options.thumbnail || null)
      .addFields(options.fields || [])
      .setFooter(options.footer ? { text: options.footer.text, iconURL: options.footer.icon } : null)
      .setTimestamp(options.timestamp !== false ? new Date() : null);
  }
}

module.exports = Embed;
