import axios from 'axios';

// Changed to 5054 to match your backend
const API_URL = 'http://localhost:5054/api/Customer'; 

const customerService = {
    getAll: () => axios.get(API_URL),
    create: (data) => axios.post(API_URL, data),
    delete: (phone) => axios.delete(`${API_URL}/${phone}`)
};

export default customerService;