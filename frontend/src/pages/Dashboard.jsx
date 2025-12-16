import { useState, useEffect } from 'react';
import Header from '../components/Header';
import ServerCard from '../components/ServerCard';
import MetricChart from '../components/MetricChart';
import AlertPanel from '../components/AlertPanel';
import ManualControlPanel from '../components/ManualControlPanel';
import Toast from '../components/Toast';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import socketService from '../services/socket';
import metricsAPI from '../services/api';

const Dashboard = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [servers, setServers] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [selectedServer, setSelectedServer] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Initialize Socket.io connection and load initial data
  useEffect(() => {
    // Connect to Socket.io
    socketService.connect();

    // Listen to connection status
    socketService.on('connection', (data) => {
      setIsConnected(data.connected);
      if (data.connected) {
        showToast('Connected to server', 'success');
      } else {
        showToast('Disconnected from server', 'error');
      }
    });

    // Listen to server updates
    socketService.on('server:update', (data) => {
      console.log('Server update received:', data);
      updateMetric(data);
    });

    // Listen to alerts
    socketService.on('server:alert', (data) => {
      console.log('Alert received:', data);
      addAlert(data);
      showToast(`Alert: ${data.type.toUpperCase()} on ${data.serverName}`, 'warning');
    });

    // Load initial data
    loadInitialData();

    // Cleanup on unmount
    return () => {
      socketService.disconnect();
    };
  }, []);

  // Load chart data when server is selected
  useEffect(() => {
    if (selectedServer) {
      loadChartData(selectedServer._id);
    }
  }, [selectedServer]);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const response = await metricsAPI.getLatest();
      
      if (response.success && response.data.length > 0) {
        // Extract servers and metrics
        const serverMap = {};
        const metricMap = {};

        response.data.forEach((item) => {
          const server = item.serverId;
          serverMap[server._id] = server;
          metricMap[server._id] = {
            cpu: item.cpu,
            ram: item.ram,
            disk: item.disk,
            timestamp: item.timestamp,
          };
        });

        setServers(Object.values(serverMap));
        setMetrics(metricMap);

        // Select first server by default
        if (Object.values(serverMap).length > 0) {
          setSelectedServer(Object.values(serverMap)[0]);
        }
      }
    } catch (error) {
      console.error('Error loading initial data:', error);
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadChartData = async (serverId) => {
    try {
      const response = await metricsAPI.getServerMetrics(serverId, 30);
      if (response.success) {
        setChartData(response.data);
      }
    } catch (error) {
      console.error('Error loading chart data:', error);
    }
  };

  const updateMetric = (data) => {
    // Update metrics state
    setMetrics((prev) => ({
      ...prev,
      [data.serverId._id || data.serverId]: {
        cpu: data.cpu,
        ram: data.ram,
        disk: data.disk,
        timestamp: data.timestamp,
      },
    }));

    // Update chart data if this is the selected server
    if (selectedServer && (data.serverId._id === selectedServer._id || data.serverId === selectedServer._id)) {
      setChartData((prev) => {
        const newData = [...prev, data];
        // Keep only last 30 data points
        return newData.slice(-30);
      });
    }

    // Update server info if needed
    if (data.serverId._id) {
      setServers((prev) => {
        const existing = prev.find((s) => s._id === data.serverId._id);
        if (!existing) {
          return [...prev, data.serverId];
        }
        return prev.map((s) =>
          s._id === data.serverId._id ? { ...s, ...data.serverId } : s
        );
      });
    }
  };

  const addAlert = (alertData) => {
    setAlerts((prev) => [alertData, ...prev].slice(0, 50)); // Keep only last 50 alerts
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const handleServerSelect = (server) => {
    setSelectedServer(server);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg">
        <Header isConnected={isConnected} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <LoadingSkeleton />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header isConnected={isConnected} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Server Overview Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Server Overview</h2>
          {servers.length === 0 ? (
            <div className="bg-dark-card border border-dark-border rounded-lg p-12 text-center">
              <p className="text-gray-400">No servers found</p>
              <p className="text-sm text-gray-500 mt-2">
                Make sure the backend is running and dummy agent is sending data
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {servers.map((server) => (
                <ServerCard
                  key={server._id}
                  server={server}
                  metric={metrics[server._id]}
                  onClick={() => handleServerSelect(server)}
                  isSelected={selectedServer?._id === server._id}
                />
              ))}
            </div>
          )}
        </section>

        {/* Charts and Alerts Section */}
        {selectedServer && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Chart Section */}
              <div className="lg:col-span-2">
                <MetricChart
                  data={chartData}
                  title="Real-time Metrics"
                  selectedServer={selectedServer}
                />
              </div>

              {/* Alert Panel */}
              <div className="lg:col-span-1">
                <AlertPanel alerts={alerts} />
              </div>
            </div>

            {/* Manual Control Panel */}
            <div className="mt-6">
              <ManualControlPanel server={selectedServer} />
            </div>
          </>
        )}
      </main>

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;
