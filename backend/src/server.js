const http = require('http');
const { loadEnv } = require('./config/env');

loadEnv();

const { connectDB } = require('./config/db');
const { ensureFeaturedUnBookStep } = require('./lib/bootstrapFeaturedProjects');
const { app } = require('./app');
const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await connectDB();
    try {
      await ensureFeaturedUnBookStep();
    } catch (seedError) {
      console.warn('Featured project bootstrap skipped:', seedError.message);
    }
    const server = http.createServer(app);

    server.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error.message);
    process.exit(1);
  }
}

start();
