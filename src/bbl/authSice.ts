import { createAppSlice } from '../createAppSlice';
import { supabase } from '../API/supabase';
import type { AuthState } from '../types';

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
  registered: false
};

export const authSlice= createAppSlice(
    {name: "authSlice",
    initialState,
    reducers: (create)=>({
        regestration: create.asyncThunk(async ({email, password}: {email: string, password: string}, thunkApi)=>{
            try {
                const result= await supabase.auth.signUp({email: email, password: password})
                return(result)
                
            } catch (error) {
                thunkApi.rejectWithValue('ошибка отправки на сервер')
            }
        }, {
            pending: (state)=>{
                state.error= null
                state.loading= true
                state.registered= false
            },
            fulfilled: (state, action)=>{
                state.user = action.payload?.data.user
                state.registered= true
                state.error= null
            },
            rejected: (state, action)=>{
                if(typeof action.payload === 'string'){
                state.error= action.payload}
            },
            settled: (state)=>{
                state.loading= false
            }

        }
    )
    })
    
    }

)

export default authSlice.reducer
export const {regestration}= authSlice.actions