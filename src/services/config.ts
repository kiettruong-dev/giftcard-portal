
 
import { ACCESS_KEY, ACCOUNT_TYPE_KEY, API, ROLE_KEY } from '@contants';
import { useCookie, useGetToken } from '@utils';
import axios, { type AxiosError } from 'axios';

export const api = axios.create({
    timeout: 60000,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
        "ngrok-skip-browser-warning": "true"
    },

});

api.interceptors.request.use(
    (config) => {
        const { accessToken } = useGetToken();
        const newConfig = { ...config };
        if (accessToken) {
            newConfig.headers.Authorization = `Bearer ${accessToken}`;
        }
        return newConfig;
    },
    (error) => {
        return Promise.reject(error);
    }
);

let refreshTokenRequest: any = null;

api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        const { accessToken } = useGetToken();
        if (error?.response?.status === 401 && accessToken) {
            const { setData, removeData } = useCookie()
            refreshTokenRequest = refreshTokenRequest || handleTokenExpired();
            const result = refreshTokenRequest;
            return result
                .then(({ accessToken }) => {
                    setData([
                        { data: accessToken, key: ACCESS_KEY },
                    ])
                    refreshTokenRequest = null;
                    api.defaults.headers.Authorization = `Bearer ${accessToken}`;
                    const newConfig = {
                        ...error.config,
                        headers: {
                            ...error.config?.headers,
                            Authorization: `Bearer ${accessToken}`
                        }
                    };
                    return api(newConfig);
                })
                .catch((error) => {
                    console.log("Can not get refresh token:", error)
                    removeData([ACCESS_KEY, ROLE_KEY, ACCOUNT_TYPE_KEY])
                    location.reload()
                });
        }
        return Promise.reject(error);
    }
);

const handleTokenExpired = () => {
    return new Promise(async (resolve, reject) => {
        axios.post(API.REFRESH)
            .then((response) => {
                const { accessToken } = response?.data?.data;
                resolve({ accessToken });
            })
            .catch((err) => {
                reject(err);
            });
    });
};