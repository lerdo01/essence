const fs = require('fs');
const path = require('path');
const { Collection } = require('discord.js');
const Logger = require('../utils/logger');

class CommandHandler {
  static load(client) {
    client.slashCommands = new Collection();
    client.prefixCommands = new Collection();

    this._loadSlashCommands(client);
    this._loadPrefixCommands(client);
  }

  static _loadSlashCommands(client) {
    const commandsPath = path.join(__dirname, '..', 'commands', 'slash');
    const categories = fs.readdirSync(commandsPath).filter(f => !f.endsWith('.js'));

    let count = 0;
    for (const category of categories) {
      const categoryPath = path.join(commandsPath, category);
      const stat = fs.statSync(categoryPath);

      if (!stat.isDirectory()) continue;

      const commandFiles = fs.readdirSync(categoryPath).filter(file => file.endsWith('.js'));

      for (const file of commandFiles) {
        const filePath = path.join(categoryPath, file);
        const command = require(filePath);

        if (!command.data || !command.execute) {
          Logger.warn(`Slash command at ${filePath} is missing "data" or "execute" — skipped.`);
          continue;
        }

        command.category = category;
        client.slashCommands.set(command.data.name, command);
        count++;
      }
    }

    Logger.info(`Loaded ${count} slash command(s)`);
  }

  static _loadPrefixCommands(client) {
    const commandsPath = path.join(__dirname, '..', 'commands', 'prefix');
    const categories = fs.readdirSync(commandsPath).filter(f => !f.endsWith('.js'));

    let count = 0;
    for (const category of categories) {
      const categoryPath = path.join(commandsPath, category);
      const stat = fs.statSync(categoryPath);

      if (!stat.isDirectory()) continue;

      const commandFiles = fs.readdirSync(categoryPath).filter(file => file.endsWith('.js'));

      for (const file of commandFiles) {
        const filePath = path.join(categoryPath, file);
        const command = require(filePath);

        if (!command.name || !command.execute) {
          Logger.warn(`Prefix command at ${filePath} is missing "name" or "execute" — skipped.`);
          continue;
        }

        command.category = category;
        client.prefixCommands.set(command.name, command);

        if (command.aliases && Array.isArray(command.aliases)) {
          for (const alias of command.aliases) {
            client.prefixCommands.set(alias, command);
          }
        }

        count++;
      }
    }

    Logger.info(`Loaded ${count} prefix command(s)`);
  }
}

module.exports = CommandHandler;
