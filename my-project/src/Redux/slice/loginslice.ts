import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from 'axios'
import { Errormesg, Url } from "../../interface"



const initialState = {
    isLoading : false,
    isSuccess : false,
    isError : false,
    message : "",
    data: {}
}


export const loginfn = createAsyncThunk(
    '/user/login',
    async(data : any, {rejectWithValue}) => {
        try {
            const res = await axios.post(`${Url}/user/login`, data)
            return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)




export const loginslice = createSlice({
    name: 'login',
    reducers : {
        resetloginState : () => initialState
    },
    initialState,
    extraReducers(builder) {
        // pending
        builder.addCase(loginfn.pending, ()=> ({
            ...initialState,
            isLoading : true
        }))
        .addCase(loginfn.fulfilled , (_state, action)=> ({
            ...initialState,
            isSuccess : true,
            data: action.payload
        }))
        .addCase(loginfn.rejected , (_state , action)=> ({
            ...initialState,
            isError : true,
            message :String(action.payload)
        }))
    },
})

export const {resetloginState} = loginslice.actions