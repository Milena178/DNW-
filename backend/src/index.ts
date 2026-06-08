import { app, logger } from './server';
import { env } from './utils/env';

// Start the server
app.listen(env.PORT, () => {
  const { NODE_ENV, HOST, PORT } = env;
  logger.info(`${NODE_ENV} Server is running on http://${HOST}:${PORT}`);
});

export { app };
