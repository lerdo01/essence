const { Client, GatewayIntentBits, Collection } = require('discord.js');
const config = require('./config');
const Logger = require('./utils/logger');

const client = new Client({
  intents: Object.entries(config.intents)
    .filter(([, enabled]) => enabled)
    .map(([name]) => GatewayIntentBits[name]),
});

client.slashCommands = new Collection();
client.prefixCommands = new Collection();

require('./handlers/commandHandler').load(client);
require('./handlers/eventHandler').load(client);

client.login(config.token).catch(err => {
  Logger.error(`Failed to login: ${err.message}`);
  process.exit(1);
});

process.on('unhandledRejection', err => {
  Logger.error(`Unhandled rejection: ${err.message}`);
});

process.on('uncaughtException', err => {
  Logger.error(`Uncaught exception: ${err.message}`);
});
