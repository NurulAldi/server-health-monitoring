import { AlertTriangle, Clock, TrendingUp } from 'lucide-react';
import { useEffect, useRef } from 'react';

const AlertPanel = ({ alerts }) => {
  const alertsEndRef = useRef(null);

  // Auto scroll to latest alert
  useEffect(() => {
    if (alerts.length > 0) {
      alertsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [alerts]);

  const getAlertIcon = (type) => {
    return <AlertTriangle className="w-5 h-5" />;
  };

  const getAlertColor = (type, value, threshold) => {
    if (type === 'disk') {
      return value < threshold / 2 ? 'critical' : 'warning';
    }
    return value > threshold * 1.2 ? 'critical' : 'warning';
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000); // seconds

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return date.toLocaleTimeString('id-ID');
  };

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-5 h-5 text-status-critical" />
          <h3 className="text-lg font-semibold text-white">Alert Monitor</h3>
        </div>
        <div className="px-3 py-1 rounded-full bg-status-critical bg-opacity-10 text-status-critical text-sm font-medium">
          {alerts.length} {alerts.length === 1 ? 'Alert' : 'Alerts'}
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <AlertTriangle className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No alerts yet</p>
            <p className="text-xs mt-1">System is running normally</p>
          </div>
        ) : (
          <>
            {alerts.map((alert, index) => {
              const severity = getAlertColor(alert.type, alert.value, alert.threshold);
              const severityColor =
                severity === 'critical' ? 'status-critical' : 'status-warning';

              return (
                <div
                  key={index}
                  className={`border-l-4 border-${severityColor} bg-${severityColor} bg-opacity-5 rounded-r-lg p-4 animate-pulse-slow hover:bg-opacity-10 transition-all`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className={`text-${severityColor}`}>
                        {getAlertIcon(alert.type)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-sm">
                          {alert.serverName || 'Unknown Server'}
                        </h4>
                        <p className={`text-xs text-${severityColor} font-medium mt-0.5`}>
                          {alert.type.toUpperCase()} Alert
                        </p>
                      </div>
                    </div>
                    <div
                      className={`px-2 py-1 rounded text-xs font-bold bg-${severityColor} bg-opacity-20 text-${severityColor}`}
                    >
                      {severity.toUpperCase()}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                    <div>
                      <div className="flex items-center space-x-1 text-gray-400 text-xs mb-1">
                        <TrendingUp className="w-3 h-3" />
                        <span>Current Value</span>
                      </div>
                      <p className={`font-bold text-${severityColor}`}>{alert.value}%</p>
                    </div>
                    <div>
                      <div className="text-gray-400 text-xs mb-1">Threshold</div>
                      <p className="font-bold text-gray-300">
                        {alert.type === 'disk' ? '<' : '>'} {alert.threshold}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 mt-3 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{formatTimestamp(alert.timestamp)}</span>
                  </div>
                </div>
              );
            })}
            <div ref={alertsEndRef} />
          </>
        )}
      </div>
    </div>
  );
};

export default AlertPanel;
