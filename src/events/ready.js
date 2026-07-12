const { Events, ActivityType } = require('discord.js');
const Logger = require('../utils/logger');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    Logger.info(`Logged in as ${client.user.tag}`);
    Logger.info(`Serving ${client.guilds.cache.size} guild(s) and ${client.users.cache.size} user(s)`);

    client.user.setPresence({
      activities: [{ name: '/help | !e help', type: ActivityType.Listening }],
      status: 'online',
    });
  },
};
