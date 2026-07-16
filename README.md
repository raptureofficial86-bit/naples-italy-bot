# Naples, Italy Status E.H - Bot v2.0

Bot Discord con comandi slash per gestire l'apertura e la chiusura del server con embed personalizzati e banner dinamici.

## 🎮 Comandi

- `/apertura server` - Imposta il server come online
- `/chiusura server` - Imposta il server come offline
- `/stato` - Mostra lo stato attuale

## 📋 Installazione

1. Esegui `npm install`
2. Compila il file `.env` con i tuoi valori (vedi sotto)
3. Registra i comandi: `npm run deploy`
4. Avvia il bot: `npm start`

## 🔑 Variabili d'ambiente (.env)

```
TOKEN=<il_tuo_token_discord>
APPLICATION_ID=<il_tuo_application_id>
GUILD_ID=<optional_guild_id>
SERVER_NAME=Naples, Italy Status E.H
MODERATION_ENABLED=true
EMBED_COLOR=#5865F2
```

### Come ottenere i dati:

1. **TOKEN**: [Discord Developer Portal](https://discord.com/developers/applications) → La tua app → Bot → Token
2. **APPLICATION_ID**: [Discord Developer Portal](https://discord.com/developers/applications) → La tua app → General Information → Application ID
3. **GUILD_ID**: (opzionale) ID del server Discord

## 🚀 Hosting

### Opzione 1: PC Locale
```bash
npm start
```

### Opzione 2: Railway ⭐ (CONSIGLIATO)
1. Vai su [Railway.app](https://railway.app)
2. Crea un nuovo progetto
3. Collega il repository GitHub
4. Aggiungi le variabili d'ambiente nel dashboard
5. Deploya automaticamente

Railway offre una generosa quota gratuita e uptime 24/7.

### Opzione 3: Replit
- Carica il progetto su Replit
- Configura le variabili d'ambiente
- Usa `Replit UptimeRobot` per tenere il bot online 24/7

### Opzione 4: VPS/Server Dedicato
```bash
pm2 start index.js --name "naples-bot"
pm2 save
pm2 startup
```

### Opzione 5: Heroku (legacy)
```bash
heroku create your-app-name
heroku config:set TOKEN=<token> APPLICATION_ID=<id>
git push heroku main
```
