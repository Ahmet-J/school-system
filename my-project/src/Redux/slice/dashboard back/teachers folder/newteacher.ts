import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { Errormesg, Url } from "../../../../interface"

import axios from "axios"
import { resetloginState } from "../../loginslice"




const initialState = {
    isSuccess: false,
    isError: false,
    isLoading: false,
    message: "",
}


export const newteacher = createAsyncThunk(
    '/teacher/new',
    async(data:any, {rejectWithValue})=> {
        try {
            const res = await axios.post(`${Url}/teacher/create`, data)
            return res.data
            
        } catch (error) {
            if(error instanceof axios.AxiosError){
                 return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
               

        }
    })


export const newteacherSLice = createSlice({
    name: "new teacher",
    reducers: {
        resetnewteacher : () => initialState
    },
    initialState,
    extraReducers(builder) {
        builder.addCase(newteacher.pending, (state, action)=> ({
            ...initialState,
            isLoading: true
        }))
        .addCase(newteacher.fulfilled, (state, action)=> ({
            ...initialState,
            isSuccess: true,
            data:action.payload
        }))
        .addCase(newteacher.rejected, (state, action)=> ({
            ...initialState,
            isError: true,
            message:String(action.payload)

        }))
    },
})


export const {resetnewteacher} = newteacherSLice.actions