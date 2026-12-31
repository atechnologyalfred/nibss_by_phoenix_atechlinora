import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const nibssClient = axios.create({
    baseURL: process.env.NIBSS_BASE_URL || 'https://nibssbyphoenix.onrender.com',
});

export const onboardFintech = async (data) => {
    const response = await nibssClient.post('/api/fintech/onboard', data);
    return response.data;
};

export const NIBSS_TOKEN = async () => {
    const response = await nibssClient.post('/api/auth/token', {
        apiKey: process.env.NIBSS_API_KEY,
        apiSecret: process.env.NIBSS_API_SECRET,
    });
    return response.data.token;
};

export const insertBVN = async (data) => {
    const response = await nibssClient.post('/api/insertBvn', data);
    return response.data;
};

export const insertNIN = async (data) => {
    const response = await nibssClient.post('/api/insertNin', data);
    return response.data;
};

export const validateBVN = async (data) => {
    const response = await nibssClient.post('/api/validateBvn', data);
    return response.data;
};

export const validateNIN = async (data) => {
    const response = await nibssClient.post('/api/validateNin', data);
    return response.data;
};

export const createAccount = async (data, token) => {
    const response = await nibssClient.post('/api/account/create', data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export const accountBalance = async (accountNumber, token) => {
    const response = await nibssClient.get(`/api/account/balance/${accountNumber}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export const accountNameEnquiry = async (accountNumber, token) => {
    const response = await nibssClient.get(`/api/account/name-enquiry/${accountNumber}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export const accounts = async (token) => {
    const response = await nibssClient.get('/api/accounts', {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export const transfer = async (data, token) => {
    const response = await nibssClient.post('/api/transfer', data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export const transaction = async (tnx, token) => {
    const response = await nibssClient.get(`/api/transaction/${tnx}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};
