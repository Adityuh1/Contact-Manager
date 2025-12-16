'use server';
import { redirect } from "next/navigation";
import axios from "axios";
import { deleteSession , setSession } from "../_lib/session";
import { UserType } from "../_types/user";

const API_URL = 'http://localhost:3001';

export const loginAction = async (formData: FormData) => {
    // let isLoggedIn = false;
    console.log('Form Data:', formData);
    try{
        const response  = await axios.get(
        `${API_URL}/users?email=${formData.get('email')}&password=${formData.get(
        'password'
        )}`
    );
        const user: UserType = response.data[0];
        if(!user){
            throw new Error('Invalid credentials');
        };
        await setSession({name: user.name, email: user.email, id: user.id, password: user.password});
        redirect('/contact');
        // isLoggedIn = true;
        //set user in the cookies
    }catch(error){
        throw new Error('Login failed' , {cause: error});
    };
    // 4. Redirect happens safely OUTSIDE the try/catch block
    // if (isLoggedIn) {
    //     redirect('/contact');
    // };
};
export const logoutAction = async () => {
    await deleteSession();
    redirect('/login');
};