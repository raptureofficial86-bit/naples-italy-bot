require('dotenv').config();

const { Client, GatewayIntentBits, Events, EmbedBuilder, SlashCommandBuilder } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const serverName = process.env.SERVER_NAME || 'Naples, Italy Status E.H';
const moderationEnabled = process.env.MODERATION_ENABLED === 'true';
const moderationLabel = moderationEnabled ? 'Abilitata' : 'Disabilitata';
const embedColor = process.env.EMBED_COLOR || '#5865F2';
let serverStatus = 'closed';

const commands = [
  new SlashCommandBuilder()
    .setName('apertura')
    .setDescription('Segnala che il server è aperto')
    .addSubcommand(subcommand => subcommand.setName('server').setDescription('Imposta il server come aperto')),
  new SlashCommandBuilder()
    .setName('chiusura')
    .setDescription('Segnala che il server è chiuso')
    .addSubcommand(subcommand => subcommand.setName('server').setDescription('Imposta il server come chiuso')),
  new SlashCommandBuilder()
    .setName('stato')
    .setDescription('Mostra lo stato attuale del server')
];

function buildStatusEmbed(state) {
  const isOpen = state === 'open';
  const statusEmoji = isOpen ? '🟢' : '🔴';
  const onlineStatus = isOpen ? 'Online' : 'Offline';
  const bannerUrl = isOpen 
    ? 'https://cdn.discordapp.com/attachments/1525485558460317806/1526369513598095360/server_on.png?ex=6a56c5e2&is=6a557462&hm=9989c45dff2c7c1883b33e7aa9bfc1000ca35d52eff2ef30086eac8590a6ae3e&'
    : 'https://cdn.discordapp.com/attachments/1525485558460317806/1526369514009399446/server_off.png?ex=6a56c5e2&is=6a557462&hm=836e36e72b687869293e54a8e8313d56ae950b519c59dd04a07be88496d71b66&';

  const embed = new EmbedBuilder()
    .setColor(isOpen ? '#2ecc71' : '#e74c3c')
    .setTitle(`${statusEmoji} ${serverName}`)
    .setDescription(
      isOpen
        ? '✅ Il server è attualmente **disponibile** per l\'accesso.'
        : '❌ Il server è attualmente **non disponibile** per l\'accesso.'
    )
    .addFields(
      { name: 'Estado Conexione', value: onlineStatus, inline: true },
      { name: 'Accesso', value: isOpen ? 'Aperto' : 'Chiuso', inline: true },
      { name: 'Moderazione', value: moderationLabel, inline: true },
      { name: '\u200B', value: '\u200B', inline: false },
      { name: '📋 Informazioni', value: `Accedi al server in base allo stato mostrato sopra.`, inline: false }
    )
    .setImage(bannerUrl)
    .setFooter({ text: 'Status Bot v2.0' })
    .setTimestamp();

  return embed;
}

client.once(Events.ClientReady, readyClient => {
  console.log(`✅ Bot pronto come ${readyClient.user.tag}`);
  readyClient.user.setPresence({
    activities: [{ name: 'Gestione server RP', type: 0 }],
    status: 'online'
  });
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'apertura') {
    serverStatus = 'open';
    await interaction.reply({ embeds: [buildStatusEmbed(serverStatus)] });
    return;
  }

  if (interaction.commandName === 'chiusura') {
    serverStatus = 'closed';
    await interaction.reply({ embeds: [buildStatusEmbed(serverStatus)] });
    return;
  }

  if (interaction.commandName === 'stato') {
    await interaction.reply({ embeds: [buildStatusEmbed(serverStatus)] });
  }
});

client.login(process.env.TOKEN);

module.exports = { commands };
