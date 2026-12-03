import api from './axios';

export const checkBackendHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data.status === 'ok';
  } catch (error) {
    console.error('Backend health check failed:', error);
    return false;
  }
};

export const checkAllServices = async () => {
    const services = {
        gateway: '/health',
        auth: '/auth/health',
        problems: '/problems/health',
        leaderboard: '/leaderboard/health',
    };

    const results = {};

    for (const [name, endpoint] of Object.entries(services)) {
        try {
            await api.get(endpoint);
            results[name] = 'Online';
        } catch (error) {
            results[name] = 'Offline';
        }
    }

    return results;
};