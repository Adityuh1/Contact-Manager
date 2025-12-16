import axios from "axios";
import { ContactType } from "../_types/contact";

const API_URL = 'http://localhost:3001';
export const getContacts = async (userId: string) => {
    try{
        const response = await axios.get(`${API_URL}/contacts?userId=${userId}`);
        return response.data;
    }catch(error){
        throw new Error('Failed to fetch contacts', {cause: error});
    }
};

export const getContactById = async (Id: string) => {
    try{
        const response = await axios.get(`${API_URL}/contacts/${Id}`);   
        return response.data;
    }catch(error){
        throw new Error('Failed to fetch contact', {cause: error});
    }
};

export const createContact = async (contact: ContactType) => {
    try{
        const response = await axios.post(`${API_URL}/contacts`, contact);
        return response.data;
    }catch(error){
        throw new Error('Failed to create contact', {cause: error});
    }
};