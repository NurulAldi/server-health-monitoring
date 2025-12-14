let io = null;

/**
 * Service untuk mengelola Socket.io connections dan events
 */
class SocketService {
  /**
   * Initialize Socket.io dengan HTTP server
   * @param {Object} httpServer - HTTP server instance
   */
  initialize(httpServer) {
    const socketIO = require('socket.io');
    
    io = socketIO(httpServer, {
      cors: {
        origin: '*', // Untuk development, produksi harus lebih spesifik
        methods: ['GET', 'POST'],
      },
    });

    // Handle client connections
    io.on('connection', (socket) => {
      console.log(`Client connected: ${socket.id}`);

      // Handle disconnection
      socket.on('disconnect', () => {
        console.log(`Client disconnected: ${socket.id}`);
      });

      // Client dapat subscribe ke server tertentu
      socket.on('subscribe:server', (serverId) => {
        socket.join(`server:${serverId}`);
        console.log(`Client ${socket.id} subscribed to server ${serverId}`);
      });

      socket.on('unsubscribe:server', (serverId) => {
        socket.leave(`server:${serverId}`);
        console.log(`Client ${socket.id} unsubscribed from server ${serverId}`);
      });
    });

    console.log('Socket.io initialized');
  }

  /**
   * Emit server update event ke semua connected clients
   * @param {Object} metric - Data metric yang baru
   */
  emitServerUpdate(metric) {
    if (!io) {
      console.error('Socket.io not initialized');
      return;
    }

    // Emit ke semua clients
    io.emit('server:update', metric);

    // Emit ke clients yang subscribe ke server tertentu
    io.to(`server:${metric.serverId}`).emit('server:update', metric);

    console.log(`Emitted server:update for server ${metric.serverId}`);
  }

  /**
   * Emit alert event ketika threshold terlampaui
   * @param {Object} alert - Data alert
   */
  emitAlert(alert) {
    if (!io) {
      console.error('Socket.io not initialized');
      return;
    }

    // Emit alert ke semua clients
    io.emit('server:alert', alert);

    // Emit ke clients yang subscribe ke server tertentu
    io.to(`server:${alert.serverId}`).emit('server:alert', alert);

    console.log(`Emitted server:alert for server ${alert.serverId}`);
  }

  /**
   * Emit status change event
   * @param {String} serverId - ID server
   * @param {String} oldStatus - Status lama
   * @param {String} newStatus - Status baru
   */
  emitStatusChange(serverId, oldStatus, newStatus) {
    if (!io) {
      console.error('Socket.io not initialized');
      return;
    }

    const statusChange = {
      serverId,
      oldStatus,
      newStatus,
      timestamp: new Date(),
    };

    io.emit('server:status-change', statusChange);
    io.to(`server:${serverId}`).emit('server:status-change', statusChange);

    console.log(`Emitted server:status-change for server ${serverId}`);
  }

  /**
   * Get Socket.io instance
   */
  getIO() {
    return io;
  }
}

module.exports = new SocketService();
