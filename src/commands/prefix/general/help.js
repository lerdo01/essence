const Embed = require('../../../utils/embedBuilder');
const config = require('../../../config');

module.exports = {
  name: 'help',
  aliases: ['h', 'commands'],
  description: 'Listar todos os comandos disponíveis',
  category: 'general',
  cooldown: 3,
  guildOnly: false,

  async execute(message, args) {
    const { client } = message;

    if (args[0]) {
      const cmd = client.prefixCommands.get(args[0]);
      if (!cmd) {
        return message.reply({ embeds: [Embed.error({ description: `Comando \`${args[0]}\` não encontrado.` })] });
      }

      const embed = Embed.custom({
        title: `${config.prefix}${cmd.name}`,
        description: cmd.description,
        fields: [
          { name: 'Categoria', value: cmd.category || 'Geral', inline: true },
          { name: 'Aliases', value: cmd.aliases?.length ? cmd.aliases.map(a => `\`${a}\``).join(', ') : 'Nenhum', inline: true },
          { name: 'Cooldown', value: `${cmd.cooldown || 3}s`, inline: true },
          { name: 'Apenas Servidor', value: cmd.guildOnly ? 'Sim' : 'Não', inline: true },
        ],
      });

      return message.reply({ embeds: [embed] });
    }

    const categories = {};
    client.prefixCommands.forEach(cmd => {
      if (cmd.name !== cmd.aliases?.[0]) return;
      const cat = cmd.category || 'Geral';
      if (!categories[cat]) categories[cat] = [];
      categories[cat].push(`\`${config.prefix}${cmd.name}\` — ${cmd.description}`);
    });

    const fields = Object.entries(categories).map(([name, cmds]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value: cmds.join('\n'),
    }));

    const embed = Embed.custom({
      title: 'Comandos',
      description: `Use \`${config.prefix}help <comando>\` para mais informações sobre um comando.`,
      fields,
      footer: { text: `Prefix: ${config.prefix}` },
    });

    await message.reply({ embeds: [embed] });
  },
};
