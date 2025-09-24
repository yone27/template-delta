export const getEnv = () => {
  return {
    VITE_API_URL: import.meta.env.VITE_API_URL,
    VITE_APP_NODE_ENV: import.meta.env.VITE_APP_NODE_ENV,
    VITE_CHAT_API_URL: import.meta.env.VITE_CHAT_API_URL,
  };
};
