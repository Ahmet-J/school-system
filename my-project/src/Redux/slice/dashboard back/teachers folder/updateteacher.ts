import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"
import { Url , Errormesg } from "../../../../interface";



const initialState = {
    isLoading : false,
    isError : false,
    isSuccess : false,
    message : '',
    data : {}
}
export const updateteacherfn = createAsyncThunk(
    'teacher/:id',
    async(data : any , {rejectWithValue})=> {
        try {
                  const res = await axios.put(`${Url}/teacher/update/${data.id}` , data)
            return res.data
        } catch (error) {
            if(error instanceof axios.AxiosError){
                return rejectWithValue(error.response?.data.message || Errormesg)
            }
            return rejectWithValue(Errormesg)
        }
    }
)




export const updateteacherSlice = createSlice({
    name: 'update teacher',
    reducers : {
        resetremoveteacherState : () => initialState
    },
    initialState,
    extraReducers(builder) {
        builder.addCase(updateteacherfn.pending , () => ({
            ...initialState,
            isLoading: true
        }))
        .addCase(updateteacherfn.fulfilled  , (_state, action) => ({
            ...initialState,
            isSuccess: true,
            data : action.payload
        }))
        .addCase(updateteacherfn.rejected , ( _state, action)=> ({
            ...initialState,
            isError: true,
            message : String(action.payload)
        }))
    }
})

export const {resetremoveteacherState} = updateteacherSlice.actions