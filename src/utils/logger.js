const { Collection } = require('discord.js');
const config = require('../config');

class Logger {
  static _formatDate() {
    return new Date().toLocaleString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  }

  static info(message) {
    console.log(`\x1b[36m[${this._formatDate()}]\x1b[0m \x1b[32m[INFO]\x1b[0m  ${message}`);
  }

  static warn(message) {
    console.log(`\x1b[36m[${this._formatDate()}]\x1b[0m \x1b[33m[WARN]\x1b[0m  ${message}`);
  }

  static error(message) {
    console.log(`\x1b[36m[${this._formatDate()}]\x1b[0m \x1b[31m[ERROR]\x1b[0m ${message}`);
  }

  static debug(message) {
    if (process.env.NODE_ENV === 'development') {
      console.log(`\x1b[36m[${this._formatDate()}]\x1b[0m \x1b[35m[DEBUG]\x1b[0m ${message}`);
    }
  }

  static command(message) {
    console.log(`\x1b[36m[${this._formatDate()}]\x1b[0m \x1b[34m[CMD]\x1b[0m   ${message}`);
  }
}

module.exports = Logger;
