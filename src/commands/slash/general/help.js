const { SlashCommandBuilder } = require('discord.js');
const Embed = require('../../../utils/embedBuilder');
const config = require('../../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Listar todos os comandos disponíveis')
    .addStringOption(option =>
      option.setName('command').setDescription('Obter informações sobre um comando específico')
    ),

  async execute(interaction) {
    const { client } = interaction;
    const commandName = interaction.options.getString('command');

    if (commandName) {
      const cmd = client.slashCommands.get(commandName);
      if (!cmd) {
        return interaction.reply({ embeds: [Embed.error({ description: `Comando \`${commandName}\` não encontrado.` })], ephemeral: true });
      }

      const embed = Embed.custom({
        title: `/${cmd.data.name}`,
        description: cmd.data.description,
        fields: [
          { name: 'Categoria', value: cmd.category || 'Geral', inline: true },
          { name: 'Cooldown', value: `${cmd.cooldown || 3}s`, inline: true },
        ],
      });

      return interaction.reply({ embeds: [embed] });
    }

    const categories = {};
    client.slashCommands.forEach(cmd => {
      const cat = cmd.category || 'Geral';
      if (!categories[cat]) categories[cat] = [];
      categories[cat].push(`\`/${cmd.data.name}\` — ${cmd.data.description}`);
    });

    const fields = Object.entries(categories).map(([name, cmds]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value: cmds.join('\n'),
    }));

    const embed = Embed.custom({
      title: 'Comandos',
      description: `Use \`${config.prefix}help <comando>\` ou \`/help command:<comando>\` para mais informações.`,
      fields,
      footer: { text: `Use ${config.prefix} antes dos comandos de prefixo` },
    });

    await interaction.reply({ embeds: [embed] });
  },
};
