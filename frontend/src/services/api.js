import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

export const metricsAPI = {
  // Get latest metrics for all servers
  getLatest: async () => {
    const response = await axios.get(`${API_BASE_URL}/metrics/latest`);
    return response.data;
  },

  // Get metric history for a server
  getHistory: async (serverId, limit = 50) => {
    const response = await axios.get(
      `${API_BASE_URL}/metrics/history?serverId=${serverId}&limit=${limit}`
    );
    return response.data;
  },

  // Get metrics for specific server
  getServerMetrics: async (serverId, limit = 50) => {
    const response = await axios.get(
      `${API_BASE_URL}/metrics/server/${serverId}?limit=${limit}`
    );
    return response.data;
  },

  // Get statistics for a server
  getStats: async (serverId, hours = 24) => {
    const response = await axios.get(
      `${API_BASE_URL}/metrics/stats/${serverId}?hours=${hours}`
    );
    return response.data;
  },
};

export default metricsAPI;
