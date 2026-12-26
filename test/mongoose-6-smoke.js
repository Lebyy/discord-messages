const assert = require("assert");

const strictQueryWarnings = [];
process.on("warning", (warning) => {
  if (warning.name === "DeprecationWarning" && warning.message.includes("strictQuery")) {
    strictQueryWarnings.push(warning.message);
  }
});

const mongoose = require("mongoose");
const DiscordMessages = require("../index.js");

async function main() {
  const Messages = mongoose.models.Messages;
  assert(Messages, "Messages model did not compile");

  const mongoUrl = process.env.MONGO_URL;
  assert(mongoUrl, "MONGO_URL is required");

  const suffix = `${Date.now()}-${process.pid}`;
  const userId = `smoke-user-${suffix}`;
  const guildId = `smoke-guild-${suffix}`;
  let appended;

  try {
    await DiscordMessages.setURL(mongoUrl);

    appended = await DiscordMessages.appendMessage(userId, guildId, 3);
    assert.strictEqual(appended, 3, "appendMessage should return the new message count");

    const fetched = await DiscordMessages.fetch(userId, guildId);
    assert(fetched && fetched.data, "fetch should return the saved user");
    assert.strictEqual(fetched.data.messages, 3, "fetch should return the stored message count");

    await new Promise((resolve) => setImmediate(resolve));
    assert.strictEqual(
      strictQueryWarnings.length,
      0,
      `Unexpected strictQuery warning: ${strictQueryWarnings.join("; ")}`
    );

    console.log(JSON.stringify({
      mongoose: mongoose.version,
      model: Messages.modelName,
      appended,
      fetched: fetched.data.messages,
      ok: true
    }));
  } finally {
    if (mongoose.connection.readyState === 1) {
      await DiscordMessages.resetGuild(guildId);
      await mongoose.disconnect();
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
