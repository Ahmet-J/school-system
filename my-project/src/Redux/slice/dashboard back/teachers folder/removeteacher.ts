import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"
import { Url , Errormesg } from "../../../../interface";






const initialState = {
    isLoading : false,
    isError: false,
    isSuccess: false,
    message: "",
    data: {}
}


export const removeteacherfn = createAsyncThunk(
    '/teacher/remove',
    async(id , {rejectWithValue}) => {
        try {
            const res = await axios.put(`${Url}/teacher/remove/${id}`)
            return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)



export const removeteacherSlice = createSlice ({
    name : 'removing teacher',
    reducers: {
        resetremoveteacherState : () => initialState
    },
    initialState,
    extraReducers(builder) {
        builder.addCase(removeteacherfn.pending , () => ({
            ...initialState,
            isLoading: true
        }))
        .addCase(removeteacherfn.fulfilled , (_state , action) => ({
            ...initialState,
            isSuccess: true,
            data: action.payload
        }))
        .addCase(removeteacherfn.rejected , (_state, action) => ({
            ...initialState,
            isError: true,
            message: String(action.payload)
            
        }))
    },
})

export const {resetremoveteacherState} = removeteacherSlice.actions