// API Configuration for different environments
const config = {
    development: {
        apiBaseUrl: 'http://localhost:5000',
        uploadsUrl: 'http://localhost:5000/uploads'
    },
    production: {
        apiBaseUrl: process.env.REACT_APP_API_BASE_URL || 'https://your-backend-domain.com',
        uploadsUrl: process.env.REACT_APP_UPLOADS_URL || 'https://your-backend-domain.com/uploads'
    }
};

// Get current environment
const environment = process.env.NODE_ENV || 'development';

// Export the appropriate config
export const apiConfig = config[environment];

// Helper function to get full API URL
export const getApiUrl = (endpoint) => {
    return `${apiConfig.apiBaseUrl}${endpoint}`;
};

// Helper function to get uploads URL
export const getUploadsUrl = (filename) => {
    return `${apiConfig.uploadsUrl}/${filename}`;
};
