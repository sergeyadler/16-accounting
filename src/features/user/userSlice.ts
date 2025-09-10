import {createSlice,} from "@reduxjs/toolkit";
import {loginUser, registerUser} from "../api/accountApi.ts";
import type {UserProfile} from "../../utils/types";
const initialState: UserProfile = {
    login: "",
    firstName: "",
    lastName: "",
    roles: [],
    token: undefined
};

 const userSlice =  createSlice({
    name:'user',
    initialState,
    reducers:{
            logout: ()=>{
                localStorage.removeItem("basicToken");
                return initialState;
            }
    },
    extraReducers : builder => {
        builder
            .addCase(registerUser.fulfilled, (_state,action)=> action.payload)
            .addCase(loginUser.fulfilled, (_state, action)=>{
                if (action.payload.token) {
                    localStorage.setItem("basicToken", action.payload.token);
                }
                return action.payload;
            })
    }
})
export const {logout} = userSlice.actions;
export default userSlice.reducer;