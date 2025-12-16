import { Loader2 } from 'lucide-react';

const LoadingSkeleton = () => {
  return (
    <div className="space-y-6">
      {/* Server Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-dark-card border border-dark-border rounded-lg p-5 animate-pulse"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-dark-bg rounded-lg"></div>
              <div className="flex-1">
                <div className="h-4 bg-dark-bg rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-dark-bg rounded w-1/2"></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-2 bg-dark-bg rounded"></div>
              <div className="h-2 bg-dark-bg rounded"></div>
              <div className="h-2 bg-dark-bg rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-3" />
      <p className="text-gray-400 text-sm">{message}</p>
    </div>
  );
};

export { LoadingSkeleton, LoadingSpinner };
