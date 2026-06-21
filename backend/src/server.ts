import 'dotenv/config';
import { createApp } from './app.js';
import { env } from './config/env.js';

const app = createApp();

app.listen(env.PORT, () => {
  console.log(`[VELARO API] Server running on port ${env.PORT} (${env.NODE_ENV})`);
});
