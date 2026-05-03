import { api } from './api';
import { StatsResponse } from '../types';

export const statsApi = {
    getStats: async (): Promise<StatsResponse> => {
        const response = await api.get('/stats');
        return response.data as StatsResponse;
    },
};
