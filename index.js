// index.js
require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

// ===============================
// CONFIGURATION
// ===============================
const TOKEN = process.env.TOKEN; // Set this in .env locally or Railway Variables
const WELCOME_CHANNEL_ID = '1504871507203985460';

// ===============================
// CLIENT SETUP
// ===============================
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

// ===============================
// READY EVENT
// ===============================
client.once('ready', () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

// ===============================
// PING COMMAND
// ===============================
client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content.toLowerCase() === '!ping') {
    await message.reply('Pong! 🏓');
  }
});

// ===============================
// WELCOME SYSTEM
// ===============================
client.on('guildMemberAdd', async (member) => {
  console.log(`👋 ${member.user.tag} joined the server.`);

  // Fetch the welcome channel
  const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);

  if (!channel) {
    console.log('❌ Welcome channel not found.');
    return;
  }

  // User avatar
  const avatar = member.user.displayAvatarURL({
    extension: 'png',
    size: 1024
  });

  // Create embed
  const embed = new EmbedBuilder()
    .setColor(0x2f6bff)
    .setDescription(
`「 ✦ 𝙬𝙚𝙡𝙘𝙤𝙢𝙚, ${member} ✦ 」

⋆.˚ ☾⭒.˚ 𝘼 𝙣𝙚𝙬 𝙨𝙩𝙖𝙧 𝙝𝙖𝙨 𝙟𝙤𝙞𝙣𝙚𝙙 𝙤𝙪𝙧 𝙘𝙤𝙢𝙢𝙪𝙣𝙞𝙩𝙮 ˚☽˚.⋆

𝘛𝘩𝘪𝘴 𝘪𝘴 𝘢 𝘱𝘭𝘢𝘤𝘦 𝘸𝘩𝘦𝘳𝘦 𝘧𝘳𝘪𝘦𝘯𝘥𝘴𝘩𝘪𝘱𝘴 𝘨𝘳𝘰𝘸, 𝘮𝘦𝘮𝘰𝘳𝘪𝘦𝘴 𝘢𝘳𝘦 𝘮𝘢𝘥𝘦, 𝘢𝘯𝘥 𝘦𝘷𝘦𝘳𝘺𝘰𝘯𝘦 𝘴𝘩𝘪𝘯𝘦𝘴 𝘪𝘯 𝘵𝘩𝘦𝘪𝘳 𝘰𝘸𝘯 𝘸𝘢𝘺.

𝘛𝘢𝘬𝘦 𝘺𝘰𝘶𝘳 𝘵𝘪𝘮𝘦, 𝘮𝘦𝘦𝘵 𝘯𝘦𝘸 𝘱𝘦𝘰𝘱𝘭𝘦, 𝘢𝘯𝘥 𝘣𝘦𝘤𝘰𝘮𝘦 𝘱𝘢𝘳𝘵 𝘰𝘧 𝘰𝘶𝘳 𝘴𝘵𝘰𝘳𝘺.

𝘉𝘦𝘧𝘰𝘳𝘦 𝘺𝘰𝘶 𝘴𝘵𝘢𝘳𝘵 𝘭𝘰𝘰𝘬𝘪𝘯𝘨 𝘢𝘳𝘰𝘶𝘯𝘥, 𝘱𝘭𝘦𝘢𝘴𝘦 𝘤𝘩𝘦𝘤𝘬 𝘰𝘶𝘵 𝘵𝘩𝘦𝘴𝘦 𝘤𝘩𝘢𝘯𝘯𝘦𝘭𝘴.

✦ <#1504946268131299453>
✦ <#1504946338968895759>
✦ <#1504956330480504913>

𝘔𝘢𝘺 𝘺𝘰𝘶𝘳 𝘫𝘰𝘶𝘳𝘯𝘦𝘺 𝘩𝘦𝘳𝘦 𝘣𝘦 𝘧𝘪𝘭𝘭𝘦𝘥 𝘸𝘪𝘵𝘩 𝘮𝘢𝘨𝘪𝘤 𝘢𝘯𝘥 𝘶𝘯𝘧𝘰𝘳𝘨𝘦𝘵𝘵𝘢𝘣𝘭𝘦 𝘮𝘰𝘮𝘦𝘯𝘵𝘴 ✮⋆˙`
    )
    .setThumbnail(avatar)
    .setImage(
      'https://cdn.discordapp.com/attachments/766987596130811905/1504948376561782795/920e3285167604e1bce2bf34759defb3ee965b67.gif'
    )
    .setFooter({ text: 'Welcome to the Server!' });

  // Send embed
  try {
    await channel.send({ embeds: [embed] });
    console.log('✅ Welcome message sent.');
  } catch (error) {
    console.error('❌ Failed to send welcome message:', error);
  }
});

// ===============================
// LOGIN
// ===============================
if (!TOKEN) {
  console.error('❌ TOKEN is missing. Add TOKEN to your .env file or Railway Variables.');
  process.exit(1);
}

client.login(TOKEN);