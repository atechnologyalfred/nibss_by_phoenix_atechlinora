// const url = "https://nibssbyphoenix.onrender.com/api/fintech/onboard";
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config()


//onboarding
export const onboardFintech = async (data) => {
    const response = await axios.post("https://nibssbyphoenix.onrender.com/api/fintech/onboard", data);
    return response.data;
}

//login
export const NIBSS_TOKEN = async () => {
    try {
        const response = await axios.post("https://nibssbyphoenix.onrender.com/api/auth/token", { apiKey: process.env.NIBSS_API_KEY, apiSecret: process.env.NIBSS_API_SECRET });
        console.log(response.data.token)
        return response.data.token;
    } catch (err) {
        console.error(err.message);
    }

}



//create bvn
export const insertBVN = async (data) => {
    const response = await axios.post("https://nibssbyphoenix.onrender.com/api/insertBvn", data);
    return response.data;
}

//create nin
export const insertNIN = async (data) => {
    const response = await axios.post("https://nibssbyphoenix.onrender.com/api/insertNin", data);
    return response.data;
}

//verify bvn 
export const validateBVN = async (data) => {
    const response = await axios.post("https://nibssbyphoenix.onrender.com/api/validateBvn", data);
    return response.data;
}

//verify nin 
export const validateNIN = async (data) => {
    const response = await axios.post("https://nibssbyphoenix.onrender.com/api/validateNin", data);
    return response.data;
}

//create account

export const createAccount = async (data, token) => {
    const response = await axios.post("https://nibssbyphoenix.onrender.com/api/account/create", data, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
}


//view account balance
export const accountBalance = async (accountNumber, token) => {
    const response = await axios.get(`https://nibssbyphoenix.onrender.com/api/account/balance/${accountNumber}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
}

//name enquiry
export const accountNameEnquiry = async (accountNumber, token) => {
    const response = await axios.get(`https://nibssbyphoenix.onrender.com/api/account/name-enquiry/${accountNumber}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    return response.data;
}

//view all accounts
export const accounts = async (token) => {
    const response = await axios.get("https://nibssbyphoenix.onrender.com/api/accounts", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
}

//make transfer
export const transfer = async (data, token) => {
    const response = await axios.post("https://nibssbyphoenix.onrender.com/api/transfer", data, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
}

//transaction check
export const transaction = async (tnx, token) => {
    const response = await axios.get(`https://nibssbyphoenix.onrender.com/api/transaction/${tnx}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    return response.data;

}