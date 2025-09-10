import {createAsyncThunk} from "@reduxjs/toolkit";
import type {UserProfile, UserRegister} from "../../utils/types";

export const registerUser = createAsyncThunk (
    'user/register',
    async (user : UserRegister) => {
        const response = await fetch("https://webaccounting.herokuapp.com/account/user", {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        })
        if (response.status === 409) {
            throw new Error(`User ${user.login} already exists! status: ${response.status}`);
        }
        if (!response.ok) {
        throw new Error(`Something went wrong | status: ${response.statusText}`);
        }
        return await response.json();
}

)


export const loginUser = createAsyncThunk < UserProfile,                 // что возвращаем
    { login: string; password: string } // что принимаем
> (
    'user/login',
    async ({login, password}) => {
     const basicToken = `Basic ${btoa(`${login}:${password}`)}`;
        const response = await fetch("https://webaccounting.herokuapp.com/account/login",{
            method: 'POST',
            headers: {
                "Authorization": basicToken,
                "Content-Type": "application/json"

            }
        })
        if (!response.ok){
            throw new Error(`Login failer : ${response.statusText}`)
        }
        const data = await response.json();

        return {...data, token: basicToken} as UserProfile;
    }
)