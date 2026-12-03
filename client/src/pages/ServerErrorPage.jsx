import { Link } from 'react-router-dom';
import { RefreshCw, Home, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { checkAllServices, checkBackendHealth } from '../shared/services/healthCheck';

const ServerErrorPage = () => {
  const [isRetrying, setIsRetrying] = useState(false);
  const [serviceStatus, setServiceStatus] = useState(null);

  const checkServices = useCallback(async () => {
    const statuses = await checkAllServices();
    setServiceStatus(statuses);
    return statuses;
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { void checkServices(); }, 0);
    return () => window.clearTimeout(timer);
  }, [checkServices]);

  const handleRetry = async () => {
    setIsRetrying(true);
    try {
      await checkServices();
      const isHealthy = await checkBackendHealth();
      if (isHealthy) {
        window.location.reload();
      }
    } catch {
      // Still down
    } finally {
      setIsRetrying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-lg w-full text-center relative">
        {/* Error Icon */}
        <div className="mb-8">
          <div className="bg-red-500/10 p-6 rounded-full inline-block mb-6">
            <AlertTriangle size={64} className="text-red-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Server Error</h1>
          <p className="text-gray-400 text-lg">
            Something went wrong on our end. We're working to fix it.
          </p>
        </div>

        {/* Error Details */}
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
              <span className="text-red-400 font-medium">System Status</span>
            </div>
            <span className="text-gray-400 text-sm">Error Code: 500</span>
          </div>
          
          <div className="space-y-3 mb-4 text-left">
            {serviceStatus ? (
              Object.entries(serviceStatus).map(([service, status]) => (
                <div key={service} className="flex items-center justify-between bg-gray-900/50 p-3 rounded-lg">
                  <span className="text-gray-300 capitalize">{service} Service</span>
                  <div className="flex items-center gap-2">
                    {status === 'Online' ? (
                      <CheckCircle size={16} className="text-green-400" />
                    ) : (
                      <XCircle size={16} className="text-red-400" />
                    )}
                    <span className={`text-sm ${status === 'Online' ? 'text-green-400' : 'text-red-400'}`}>
                      {status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-gray-400 text-center text-sm py-2 animate-pulse">
                Checking services...
              </div>
            )}
          </div>

          <p className="text-gray-400 text-sm leading-relaxed text-center">
            This is usually temporary and might be caused by high traffic or maintenance. 
            Please try again in a few moments.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
          <button
            onClick={handleRetry}
            disabled={isRetrying}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 
                     bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 
                     text-white font-medium rounded-xl transition-all duration-200 
                     shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw size={18} className={isRetrying ? 'animate-spin' : ''} />
            {isRetrying ? 'Retrying...' : 'Try Again'}
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 
                     border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 
                     font-medium rounded-xl transition-all duration-200"
          >
            <Home size={18} />
            Go to Homepage
          </Link>
        </div>

        {/* Status Updates */}
        <div className="text-sm text-gray-500">
          <p>You can also check our</p>
          <div className="flex justify-center gap-4 mt-2">
            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">Status Page</a>
            <span className="text-gray-600">•</span>
            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">Twitter</a>
            <span className="text-gray-600">•</span>
            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">Discord</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServerErrorPage;