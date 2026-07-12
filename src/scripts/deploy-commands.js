const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
const config = require('../config');
const Logger = require('../utils/logger');

async function deploy() {
  const commands = [];
  const commandsPath = path.join(__dirname, '..', 'commands', 'slash');
  const categories = fs.readdirSync(commandsPath).filter(f => !f.endsWith('.js'));

  for (const category of categories) {
    const categoryPath = path.join(commandsPath, category);
    if (!fs.statSync(categoryPath).isDirectory()) continue;

    const commandFiles = fs.readdirSync(categoryPath).filter(f => f.endsWith('.js'));

    for (const file of commandFiles) {
      const command = require(path.join(categoryPath, file));
      if (command.data) {
        commands.push(command.data.toJSON());
      }
    }
  }

  const rest = new REST({ version: '10' }).setToken(config.token);

  try {
    Logger.info(`Deploying ${commands.length} slash command(s)...`);

    const data = await rest.put(
      Routes.applicationGuildCommands(config.clientId, config.guildId),
      { body: commands }
    );

    Logger.info(`Successfully deployed ${data.length} slash command(s) to guild ${config.guildId}`);
  } catch (error) {
    Logger.error(`Failed to deploy commands: ${error.message}`);
  }
}

deploy();
