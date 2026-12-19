import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Errormesg, Url } from "../../../../interface";
import axios from "axios";


interface teacherresponce {
    data: teacher[]
}

const initialState = {
    isSuccess: false,
    isLoading: false,
    isError: false,
    message: "",
    data: [] as teacher[]
}

interface teacher {
            id: number;
            name: string;
            email: string;
            qualification: string;
            gender: string;
            phone: number;
            address: string;
            subjectId: number;
             created_at: string;
             updated_at: string;
}


export const getallteachers = createAsyncThunk(
    'teachers/all',
    async (_, {rejectWithValue}) => {
        try {
            const res = await axios.get<teacherresponce>(`${Url}/teacher/all`)
            return res.data.data
        } catch (error) {
            if(error instanceof axios.AxiosError)
                return rejectWithValue(error.response?.data.message || Errormesg)
                return rejectWithValue(Errormesg)
        }
    }
)




export const getallteacherSlice = createSlice({
    name: "al teachers",
    reducers: {
        resetteacher : () => initialState
    },
    initialState,
    extraReducers(builder) {
        builder.addCase(getallteachers.pending, (state, action)=> ({
            ...initialState,
            isLoading: true,
        }))
        .addCase(getallteachers.fulfilled, (state , action)=> ({
            ...initialState,
            isSUccess: true,
            data: action.payload,
        }))
        .addCase(getallteachers.rejected, (state, action)=> ({
            ...initialState,
            isError: true,
            message:String(action.payload),
        }))
    },
})



export const {resetteacher} = getallteacherSlice.actions