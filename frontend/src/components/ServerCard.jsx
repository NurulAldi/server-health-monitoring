import { Server, Cpu, MemoryStick, HardDrive, MapPin, Zap, Hand } from 'lucide-react';
import api from '../services/api';
import { useState } from 'react';

const ServerCard = ({ server, metric, onClick, isSelected }) => {
  const [isToggling, setIsToggling] = useState(false);

  if (!server) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return 'status-online';
      case 'warning':
        return 'status-warning';
      case 'critical':
        return 'status-critical';
      default:
        return 'gray-500';
    }
  };

  const getStatusGlow = (status) => {
    switch (status) {
      case 'online':
        return 'glow-green';
      case 'warning':
        return 'glow-yellow';
      case 'critical':
        return 'glow-red';
      default:
        return '';
    }
  };

  const getMetricColor = (value, type) => {
    if (type === 'disk') {
      if (value < 10) return 'text-status-critical';
      if (value < 20) return 'text-status-warning';
      return 'text-status-online';
    } else {
      if (value > 85) return 'text-status-critical';
      if (value > 70) return 'text-status-warning';
      return 'text-status-online';
    }
  };

  const getProgressBarColor = (value, type) => {
    if (type === 'disk') {
      if (value < 10) return 'bg-status-critical';
      if (value < 20) return 'bg-status-warning';
      return 'bg-status-online';
    } else {
      if (value > 85) return 'bg-status-critical';
      if (value > 70) return 'bg-status-warning';
      return 'bg-status-online';
    }
  };

  const statusColor = getStatusColor(server.status);
  const statusGlow = getStatusGlow(server.status);

  const handleToggleMode = async (e) => {
    e.stopPropagation(); // Prevent card onClick
    setIsToggling(true);

    try {
      const newMode = server.mode === 'AUTO' ? 'MANUAL' : 'AUTO';
      await api.put(`/servers/${server._id}/mode`, { mode: newMode });
      // Server will be updated via socket
    } catch (error) {
      console.error('Failed to toggle mode:', error);
      alert('Failed to toggle server mode');
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <div
      onClick={onClick}
      className={`bg-dark-card border rounded-lg p-5 cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
        isSelected
          ? `border-blue-500 ${statusGlow}`
          : 'border-dark-border hover:border-gray-600'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg bg-${statusColor} bg-opacity-10`}>
            <Server className={`w-5 h-5 text-${statusColor}`} />
          </div>
          <div>
            <h3 className="font-semibold text-white">{server.name}</h3>
            <p className="text-xs text-gray-400">{server.ip}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div
            className={`px-2 py-1 rounded text-xs font-medium bg-${statusColor} bg-opacity-10 text-${statusColor}`}
          >
            {server.status.toUpperCase()}
          </div>
          
          {/* Mode Toggle */}
          <button
            onClick={handleToggleMode}
            disabled={isToggling}
            className={`p-1.5 rounded transition-all ${
              server.mode === 'MANUAL'
                ? 'bg-purple-500 bg-opacity-20 text-purple-400 hover:bg-opacity-30'
                : 'bg-blue-500 bg-opacity-20 text-blue-400 hover:bg-opacity-30'
            } ${isToggling ? 'opacity-50 cursor-not-allowed' : ''}`}
            title={server.mode === 'MANUAL' ? 'Manual Mode' : 'Auto Mode'}
          >
            {server.mode === 'MANUAL' ? (
              <Hand className="w-4 h-4" />
            ) : (
              <Zap className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mode Indicator */}
      <div className="mb-3 flex items-center space-x-2">
        <div className={`px-2 py-0.5 rounded text-xs font-medium ${
          server.mode === 'MANUAL'
            ? 'bg-purple-500 bg-opacity-10 text-purple-400'
            : 'bg-blue-500 bg-opacity-10 text-blue-400'
        }`}>
          {server.mode === 'MANUAL' ? '🖐️ Manual Control' : '⚡ Auto Mode'}
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center space-x-2 mb-4 text-sm text-gray-400">
        <MapPin className="w-4 h-4" />
        <span>{server.location}</span>
      </div>

      {/* Metrics */}
      {metric && (
        <div className="space-y-3">
          {/* CPU */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-2 text-sm">
                <Cpu className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">CPU</span>
              </div>
              <span
                className={`text-sm font-semibold metric-value ${getMetricColor(
                  metric.cpu,
                  'cpu'
                )}`}
              >
                {metric.cpu}%
              </span>
            </div>
            <div className="h-2 bg-dark-bg rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${getProgressBarColor(
                  metric.cpu,
                  'cpu'
                )}`}
                style={{ width: `${metric.cpu}%` }}
              />
            </div>
          </div>

          {/* RAM */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-2 text-sm">
                <MemoryStick className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">RAM</span>
              </div>
              <span
                className={`text-sm font-semibold metric-value ${getMetricColor(
                  metric.ram,
                  'ram'
                )}`}
              >
                {metric.ram}%
              </span>
            </div>
            <div className="h-2 bg-dark-bg rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${getProgressBarColor(
                  metric.ram,
                  'ram'
                )}`}
                style={{ width: `${metric.ram}%` }}
              />
            </div>
          </div>

          {/* Disk */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-2 text-sm">
                <HardDrive className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">Disk</span>
              </div>
              <span
                className={`text-sm font-semibold metric-value ${getMetricColor(
                  metric.disk,
                  'disk'
                )}`}
              >
                {metric.disk}%
              </span>
            </div>
            <div className="h-2 bg-dark-bg rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${getProgressBarColor(
                  metric.disk,
                  'disk'
                )}`}
                style={{ width: `${metric.disk}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Last Update */}
      {metric && (
        <div className="mt-4 pt-3 border-t border-dark-border">
          <p className="text-xs text-gray-500">
            Last update: {new Date(metric.timestamp).toLocaleTimeString('id-ID')}
          </p>
        </div>
      )}
    </div>
  );
};

export default ServerCard;
