import 'dotenv/config';
import { App } from '@slack/bolt';

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
});

app.command('/hello', async ({ command, ack, respond }) => {
  await ack();
  await respond(`Hello <@${command.user_id}>! Your bot is online.`);
});

app.message(async ({ message, logger }) => {
  if (message.subtype) return;

  logger.info({
    channel: message.channel,
    user: message.user,
    text: message.text,
  });
});

(async () => {
  await app.start();
  console.log('Bolt bot is running');
})();