const fs = require('fs');
const path = require('path');
const Logger = require('../utils/logger');

class EventHandler {
  static load(client) {
    const eventsPath = path.join(__dirname, '..', 'events');
    const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

    for (const file of eventFiles) {
      const filePath = path.join(eventsPath, file);
      const event = require(filePath);
      const eventName = file.replace('.js', '');

      if (event.once) {
        client.once(eventName, (...args) => event.execute(...args));
      } else {
        client.on(eventName, (...args) => event.execute(...args));
      }

      Logger.info(`Loaded event: ${eventName}`);
    }
  }
}

module.exports = EventHandler;
