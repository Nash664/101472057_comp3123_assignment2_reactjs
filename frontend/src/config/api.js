const getApiUrl = () => {
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  return 'http://localhost:3001/api';
};

export const API_URL = getApiUrl();
export const BASE_URL = API_URL.replace('/api', '');

