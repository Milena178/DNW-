import { env } from './env';
import { app, logger } from './server';

// Start the server
app.listen(env.PORT, () => {
  const { NODE_ENV, HOST, PORT } = env;
  logger.info(`${NODE_ENV} Server is running on http://${HOST}:${PORT}`);
});
