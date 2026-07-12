require('dotenv').config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,
  prefix: process.env.PREFIX || '!',
  embedColor: '#5865F2',
  owners: [],
  intents: {
    Guilds: true,
    GuildMessages: true,
    GuildMembers: true,
    MessageContent: true,
  },
};
