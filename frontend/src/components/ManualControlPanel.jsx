import { useState, useEffect } from 'react';
import { Sliders, Send, AlertCircle } from 'lucide-react';
import api from '../services/api';

const ManualControlPanel = ({ server }) => {
  const [cpu, setCpu] = useState(50);
  const [ram, setRam] = useState(50);
  const [disk, setDisk] = useState(50);
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState(null);

  // Reset values when server changes
  useEffect(() => {
    setCpu(50);
    setRam(50);
    setDisk(50);
    setMessage(null);
  }, [server?._id]);

  if (!server || server.mode !== 'MANUAL') {
    return (
      <div className="bg-dark-card border border-dark-border rounded-lg p-6">
        <div className="flex items-center space-x-3 text-gray-500">
          <AlertCircle className="w-5 h-5" />
          <p className="text-sm">
            {!server 
              ? 'Select a server to enable manual control' 
              : 'Switch server to MANUAL mode to inject custom metrics'}
          </p>
        </div>
      </div>
    );
  }

  const handleInject = async () => {
    setIsSending(true);
    setMessage(null);

    try {
      const response = await api.post(`/servers/${server._id}/manual-metrics`, {
        cpu,
        ram,
        disk
      });

      setMessage({
        type: 'success',
        text: 'Metrics injected successfully! Check chart & alerts.'
      });

      // Clear message after 3 seconds
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to inject metrics'
      });
    } finally {
      setIsSending(false);
    }
  };

  const getSliderColor = (value, type) => {
    if (type === 'disk') {
      if (value < 10) return 'accent-red-500';
      if (value < 20) return 'accent-yellow-500';
      return 'accent-green-500';
    } else {
      if (value > 85) return 'accent-red-500';
      if (value > 70) return 'accent-yellow-500';
      return 'accent-green-500';
    }
  };

  const getValueColor = (value, type) => {
    if (type === 'disk') {
      if (value < 10) return 'text-red-400';
      if (value < 20) return 'text-yellow-400';
      return 'text-green-400';
    } else {
      if (value > 85) return 'text-red-400';
      if (value > 70) return 'text-yellow-400';
      return 'text-green-400';
    }
  };

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 rounded-lg bg-purple-500 bg-opacity-10">
          <Sliders className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <h3 className="font-semibold text-white">Manual Health Override</h3>
          <p className="text-xs text-gray-400">
            Inject custom metrics for testing • Server: {server.name}
          </p>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div
          className={`mb-4 p-3 rounded-lg border ${
            message.type === 'success'
              ? 'bg-green-500 bg-opacity-10 border-green-500 text-green-400'
              : 'bg-red-500 bg-opacity-10 border-red-500 text-red-400'
          }`}
        >
          <p className="text-sm">{message.text}</p>
        </div>
      )}

      {/* Sliders */}
      <div className="space-y-6">
        {/* CPU Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-gray-300 font-medium">CPU Usage</label>
            <span className={`text-lg font-bold ${getValueColor(cpu, 'cpu')}`}>
              {cpu}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={cpu}
            onChange={(e) => setCpu(Number(e.target.value))}
            className={`w-full h-2 rounded-lg appearance-none cursor-pointer bg-dark-bg ${getSliderColor(
              cpu,
              'cpu'
            )}`}
            style={{
              background: `linear-gradient(to right, 
                ${cpu > 85 ? '#ef4444' : cpu > 70 ? '#eab308' : '#22c55e'} 0%, 
                ${cpu > 85 ? '#ef4444' : cpu > 70 ? '#eab308' : '#22c55e'} ${cpu}%, 
                #1a1f2e ${cpu}%, 
                #1a1f2e 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span className="text-yellow-500">Warning: 70%</span>
            <span className="text-red-500">Critical: 85%</span>
            <span>100%</span>
          </div>
        </div>

        {/* RAM Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-gray-300 font-medium">RAM Usage</label>
            <span className={`text-lg font-bold ${getValueColor(ram, 'ram')}`}>
              {ram}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={ram}
            onChange={(e) => setRam(Number(e.target.value))}
            className={`w-full h-2 rounded-lg appearance-none cursor-pointer bg-dark-bg ${getSliderColor(
              ram,
              'ram'
            )}`}
            style={{
              background: `linear-gradient(to right, 
                ${ram > 85 ? '#ef4444' : ram > 70 ? '#eab308' : '#22c55e'} 0%, 
                ${ram > 85 ? '#ef4444' : ram > 70 ? '#eab308' : '#22c55e'} ${ram}%, 
                #1a1f2e ${ram}%, 
                #1a1f2e 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span className="text-yellow-500">Warning: 70%</span>
            <span className="text-red-500">Critical: 85%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Disk Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-gray-300 font-medium">Disk Available</label>
            <span className={`text-lg font-bold ${getValueColor(disk, 'disk')}`}>
              {disk}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={disk}
            onChange={(e) => setDisk(Number(e.target.value))}
            className={`w-full h-2 rounded-lg appearance-none cursor-pointer bg-dark-bg ${getSliderColor(
              disk,
              'disk'
            )}`}
            style={{
              background: `linear-gradient(to right, 
                ${disk < 10 ? '#ef4444' : disk < 20 ? '#eab308' : '#22c55e'} 0%, 
                ${disk < 10 ? '#ef4444' : disk < 20 ? '#eab308' : '#22c55e'} ${disk}%, 
                #1a1f2e ${disk}%, 
                #1a1f2e 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span className="text-red-500">Critical: 10%</span>
            <span className="text-yellow-500">Warning: 20%</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Inject Button */}
      <button
        onClick={handleInject}
        disabled={isSending}
        className="mt-6 w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSending ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Injecting...</span>
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            <span>Inject Health Status</span>
          </>
        )}
      </button>

      {/* Info */}
      <div className="mt-4 p-3 bg-blue-500 bg-opacity-5 border border-blue-500 border-opacity-20 rounded-lg">
        <p className="text-xs text-blue-400">
          💡 <strong>Tip:</strong> Try setting CPU &gt; 85% or Disk &lt; 10% to trigger critical
          alerts and email notifications!
        </p>
      </div>
    </div>
  );
};

export default ManualControlPanel;
