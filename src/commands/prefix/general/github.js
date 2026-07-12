const Embed = require('../../../utils/embedBuilder');

const GITHUB_API = 'https://api.github.com';

module.exports = {
  name: 'github',
  aliases: ['gh', 'gitprofile'],
  description: 'Exibir informações de um perfil do GitHub',
  category: 'general',
  cooldown: 5,
  guildOnly: false,

  async execute(message, args) {
    if (!args[0]) {
      const usage = Embed.warning({
        title: '📝  Uso incorreto',
        description: [
          'Forneça o nome de usuário do GitHub.',
          '',
          '> `!e github <username>`',
          '',
          '**Exemplo:** `!e github torvalds`',
        ].join('\n'),
      });
      return message.reply({ embeds: [usage] });
    }

    const username = args[0].toLowerCase();

    const loading = await message.channel.send({
      embeds: [Embed.info({ description: '⏳  Buscando perfil no GitHub...' })],
    });

    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(`${GITHUB_API}/users/${username}`),
        fetch(`${GITHUB_API}/users/${username}/repos?sort=pushed&per_page=5&direction=desc`),
      ]);

      if (profileRes.status === 404) {
        const notFound = Embed.error({
          title: '❌  Usuário não encontrado',
          description: `Não foi possível encontrar o usuário **${username}** no GitHub.\nVerifique o nome e tente novamente.`,
        });
        return loading.edit({ embeds: [notFound] });
      }

      if (profileRes.status === 403) {
        const rateLimited = Embed.warning({
          title: '⚠️  Limite de requisições',
          description: 'O GitHub está bloqueando requisições no momento.\nTente novamente em alguns minutos.',
        });
        return loading.edit({ embeds: [rateLimited] });
      }

      if (!profileRes.ok) {
        const apiError = Embed.error({
          title: '❌  Erro na API',
          description: `O GitHub retornou o código \`${profileRes.status}\`. Tente novamente mais tarde.`,
        });
        return loading.edit({ embeds: [apiError] });
      }

      const profile = await profileRes.json();
      const repos = reposRes.ok ? await reposRes.json() : [];

      const displayName = profile.name || profile.login;
      const bio = profile.bio || 'Sem bio';
      const memberSince = `<t:${Math.floor(new Date(profile.created_at).getTime() / 1000)}:R>`;

      const infoFields = [
        { name: '👥 Seguidores', value: `${profile.followers}`, inline: true },
        { name: '👤 Seguindo', value: `${profile.following}`, inline: true },
        { name: '📦 Repos', value: `${profile.public_repos}`, inline: true },
        { name: '📝 Gists', value: `${profile.public_gists}`, inline: true },
      ];

      const metaFields = [];
      if (profile.location) metaFields.push(`📍 ${profile.location}`);
      if (profile.company) metaFields.push(`🏢 ${profile.company}`);
      if (profile.blog) metaFields.push(`🌐 [Blog](${profile.blog})`);
      if (profile.twitter_username) metaFields.push(`🐦 [@${profile.twitter_username}](https://twitter.com/${profile.twitter_username})`);

      if (metaFields.length > 0) {
        infoFields.push({ name: '\u200B', value: '\u200B', inline: false });
        infoFields.push({ name: 'Informações', value: metaFields.join('\n'), inline: false });
      }

      infoFields.push({ name: '🕐 Membro desde', value: memberSince, inline: false });

      if (repos.length > 0) {
        infoFields.push({ name: '\u200B', value: '\u200B', inline: false });

        const repoLines = repos.map((repo, i) => {
          const stars = repo.stargazers_count > 0 ? ` ⭐ ${formatNumber(repo.stargazers_count)}` : '';
          const forks = repo.forks_count > 0 ? ` 🍴 ${formatNumber(repo.forks_count)}` : '';
          const lang = repo.language ? ` · ${repo.language}` : '';
          const desc = repo.description ? `\n> ${truncate(repo.description, 80)}` : '';
          return `**${i + 1}.** [${repo.name}](${repo.html_url})${stars}${forks}${lang}${desc}`;
        });

        infoFields.push({
          name: '📌  Repositórios Recentes',
          value: repoLines.join('\n'),
          inline: false,
        });
      }

      const embed = Embed.custom({
        color: '#24292e',
        title: displayName,
        description: bio,
        thumbnail: profile.avatar_url,
        author: {
          name: `github.com/${profile.login}`,
          url: profile.html_url,
          icon: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
        },
        fields: infoFields,
        footer: { text: 'Dados obtidos via GitHub API' },
      });

      await loading.edit({ embeds: [embed] });
    } catch (err) {
      const networkError = Embed.error({
        title: '❌  Erro de conexão',
        description: 'Não foi possível conectar ao GitHub.\nVerifique sua conexão e tente novamente.',
      });
      await loading.edit({ embeds: [networkError] });
    }
  },
};

function formatNumber(num) {
  if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
  return `${num}`;
}

function truncate(str, max) {
  return str.length > max ? str.slice(0, max) + '...' : str;
}
