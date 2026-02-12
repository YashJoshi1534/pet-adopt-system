import axios from 'axios';
import secureStorage from '../utils/secureStorage';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true,
});


import loadingObserver from '../utils/loadingObserver';

api.interceptors.request.use(
    (config) => {
        loadingObserver.addRequest();
        const user = secureStorage.getItem('user');
        if (user && user.accessToken) {
            config.headers.Authorization = `Bearer ${user.accessToken}`;
        }
        return config;
    },
    (error) => {
        loadingObserver.removeRequest();
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => {
        loadingObserver.removeRequest();
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // Refresh token is in the cookie, no need to send it in body
                // Note: The refresh call itself will trigger the observer again, which is fine
                const { data } = await axios.post('http://localhost:5000/api/auth/refresh', {}, { withCredentials: true });

                if (data.success) {
                    const user = secureStorage.getItem('user');
                    if (user) {
                        user.accessToken = data.data.accessToken;
                        // No refresh token in response body anymore
                        secureStorage.setItem('user', user);

                        api.defaults.headers.common['Authorization'] = `Bearer ${data.data.accessToken}`;
                        originalRequest.headers['Authorization'] = `Bearer ${data.data.accessToken}`;
                    }

                    return api(originalRequest);
                }
            } catch (err) {
                secureStorage.removeItem('user');
                window.location.href = '/login';
            }
        }
        loadingObserver.removeRequest();
        return Promise.reject(error);
    }
);

export default api;
