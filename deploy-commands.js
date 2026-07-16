require('dotenv').config();

const { REST, Routes } = require('discord.js');
const { commands } = require('./index');

(async () => {
  const token = process.env.TOKEN;
  const applicationId = process.env.APPLICATION_ID;
  const guildId = process.env.GUILD_ID;

  if (!token || !applicationId) {
    console.error('❌ TOKEN e APPLICATION_ID sono obbligatori.');
    process.exit(1);
  }

  const rest = new REST({ version: '10' }).setToken(token);
  const body = commands.map(command => command.toJSON());

  try {
    if (guildId) {
      await rest.put(Routes.applicationGuildCommands(applicationId, guildId), { body });
      console.log('✅ Comandi slash registrati per la guild specifica.');
    } else {
      await rest.put(Routes.applicationCommands(applicationId), { body });
      console.log('✅ Comandi slash registrati globalmente.');
    }
  } catch (error) {
    console.error('❌ Errore durante la registrazione dei comandi:', error);
    process.exit(1);
  }
})();
