require('dotenv').config();
const http = require('http');
const app = require('./app');
const connectDB = require('./config/db');
const { verifyEmailConnection } = require('./config/mail');
const socketService = require('./services/socket.service');

// Port configuration
const PORT = process.env.PORT || 3000;

/**
 * Start Server
 */
const startServer = async () => {
  try {
    // 1. Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await connectDB();

    // 2. Verify email configuration
    console.log('Verifying email configuration...');
    await verifyEmailConnection();

    // 3. Create HTTP server
    const httpServer = http.createServer(app);

    // 4. Initialize Socket.io
    console.log('Initializing Socket.io...');
    socketService.initialize(httpServer);

    // 5. Start listening
    httpServer.listen(PORT, () => {
      console.log('='.repeat(50));
      console.log('🚀 Server Health Monitoring System Started');
      console.log('='.repeat(50));
      console.log(`📡 HTTP Server: http://localhost:${PORT}`);
      console.log(`🔌 Socket.io: ws://localhost:${PORT}`);
      console.log(`📊 MongoDB: Connected`);
      console.log(`✉️  Email Service: Configured`);
      console.log('='.repeat(50));
      console.log('Ready to receive metrics from agents...');
      console.log('');
    });

    // Handle shutdown gracefully
    process.on('SIGINT', async () => {
      console.log('\n\nShutting down gracefully...');
      httpServer.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
      });
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

// Start the server
startServer();
