import { Activity } from 'lucide-react';

const Header = ({ isConnected }) => {
  return (
    <header className="bg-dark-card border-b border-dark-border sticky top-0 z-50 backdrop-blur-sm bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                Server Health Monitoring System
              </h1>
              <p className="text-xs text-gray-400">Real-time Infrastructure Monitor</p>
            </div>
          </div>

          {/* Connection Status */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <div
                className={`w-3 h-3 rounded-full ${
                  isConnected ? 'bg-status-online' : 'bg-status-critical'
                }`}
              >
                {isConnected && (
                  <div className="absolute inset-0 rounded-full bg-status-online animate-ping opacity-75"></div>
                )}
              </div>
            </div>
            <span
              className={`text-sm font-medium ${
                isConnected ? 'text-status-online' : 'text-status-critical'
              }`}
            >
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
