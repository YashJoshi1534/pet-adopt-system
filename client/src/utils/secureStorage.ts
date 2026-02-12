import CryptoJS from 'crypto-js';

const SECRET_KEY = import.meta.env.VITE_APP_SECRET || 'your-secret-key-CHANGE-THIS';

const secureStorage = {
    setItem: (key: string, value: any) => {
        const encrypted = CryptoJS.AES.encrypt(JSON.stringify(value), SECRET_KEY).toString();
        localStorage.setItem(key, encrypted);
    },
    getItem: (key: string) => {
        const encrypted = localStorage.getItem(key);
        if (!encrypted) return null;
        try {
            const decrypted = CryptoJS.AES.decrypt(encrypted, SECRET_KEY).toString(CryptoJS.enc.Utf8);
            return JSON.parse(decrypted);
        } catch (error) {
            console.error('Data integrity check failed');
            return null;
        }
    },
    removeItem: (key: string) => {
        localStorage.removeItem(key);
    },
    clear: () => {
        localStorage.clear();
    }
};

export default secureStorage;
