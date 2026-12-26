<h1 align="center">discord-messages</h1>
<p align="center">
  <img src="assets/banner.svg" alt="discord-messages banner: a lightweight message tracking framework for discord.js bots" width="100%">
</p>
<p align="center">
  <a href="https://www.npmjs.com/package/discord-messages"><img alt="npm version" src="https://img.shields.io/npm/v/discord-messages?style=for-the-badge"></a>
  <a href="https://www.npmjs.com/package/discord-messages"><img alt="npm downloads" src="https://img.shields.io/npm/dt/discord-messages?style=for-the-badge"></a>
  <a href="https://github.com/Lebyy/discord-messages/blob/master/LICENSE"><img alt="License: AGPL 3.0" src="https://img.shields.io/github/license/Lebyy/discord-messages?style=for-the-badge"></a>
  <a href="https://github.com/Lebyy/discord-messages/graphs/contributors"><img alt="Contributors" src="https://img.shields.io/github/contributors/Lebyy/discord-messages?style=for-the-badge"></a>
  <a href="https://discord-messages.js.org"><img alt="Documentation" src="https://img.shields.io/badge/documentation-yes-brightgreen?style=for-the-badge"></a>
</p>

## 📦 What it does

A lightweight message tracking framework for discord.js bots. It stores per-user, per-guild message counts in MongoDB and provides helpers for profiles and leaderboards.

## 🧭 Usage flow

<p align="center">
  <img src="assets/flow.svg" alt="Data flow: a Discord message goes to appendMessage(), then to the MongoDB Messages model, then to fetch() or the leaderboard helpers." width="100%">
</p>

Each MongoDB document stores `userID`, `guildID`, `messages`, and `lastUpdated`.

## 🚀 Install

```sh
npm i discord-messages
```

To update the package later:

```sh
npm update discord-messages
```

## ⚙️ Setup

```js
const Messages = require("discord-messages");

await Messages.setURL("mongodb://..."); // Run once per process.
```

TypeScript typings are included in `index.d.ts`.

## 💬 Examples

**Count a message**

```js
client.on("message", async (message) => {
  if (!message.guild) return;
  if (message.author.bot) return;

  await Messages.appendMessage(message.author.id, message.guild.id, 1);
});
```

**Read a user profile**

```js
const target = message.mentions.users.first() || message.author;
const user = await Messages.fetch(target.id, message.guild.id);

if (!user) return message.channel.send("No messages found for this user.");
message.channel.send(`> **${target.tag}** has ${user.data.messages} message(s).`);
```

**Read a leaderboard**

```js
const rows = await Messages.fetchLeaderboard(message.guild.id, 10);
const ranked = await Messages.computeLeaderboard(client, rows, true);
```

## 🧰 Methods

- `setURL`, `createUser`, `deleteUser`
- `appendMessage`, `setMessages`, `subtractMessages`
- `fetch`, `resetGuild`
- `fetchLeaderboard`, `computeLeaderboard`

## 🔗 Links

- [Documentation](https://discord-messages.js.org)
- [Support Discord](https://discord.gg/pndumb6J3t)
- [npm package](https://www.npmjs.com/package/discord-messages)
- [Issues](https://github.com/Lebyy/discord-messages/issues)

## 🙌 Credits

- [Discord-XP](https://github.com/MrAugu/discord-xp), which the original README credits as the project that made discord-messages possible.
- Built by **Lebyy**.

## 📝 License

[AGPL 3.0](https://github.com/Lebyy/discord-messages/blob/master/LICENSE)
