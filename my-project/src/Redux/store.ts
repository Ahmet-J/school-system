import { configureStore } from "@reduxjs/toolkit";
import { loginslice } from "./slice/loginslice";
import { getallteacherSlice } from "./slice/dashboard back/teachers folder/getallteachers";
import { newteacherSLice } from "./slice/dashboard back/teachers folder/newteacher";
import { updateteacherSlice } from "./slice/dashboard back/teachers folder/updateteacher";
import { removeteacherSlice } from "./slice/dashboard back/teachers folder/removeteacher";



export const store = configureStore({
    reducer :{
        loginpage : loginslice.reducer,


        // teacher
        getallteacher: getallteacherSlice.reducer,
        newteacher: newteacherSLice.reducer,
        updateteacher : updateteacherSlice.reducer,
        removeteacher : removeteacherSlice.reducer
  
    }
})
export type RootState = ReturnType<typeof store.getState>; // useSelector
export type AppDispatch = typeof store.dispatch; // useDispatch