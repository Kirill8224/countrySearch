import type { AnswerSearch } from "../types";
import { searchCity } from "../API/SearchCity";
import { createAppSlice } from "../createAppSlice";
import { hundleErrorMessage } from "../API/hundleErrorMessage";
import type { PayloadAction } from "@reduxjs/toolkit";
const initialState: AnswerSearch= {
    data: [],
    status: {
    loading: false,
    error: false,
    searched: false,
    errorMessage: null}
}

export const citySlices= createAppSlice({
    name: 'reduxSlices',
    initialState,
    reducers: (create)=> ({
        getError: create.reducer((state, action:PayloadAction<string>)=>{
            state.status.error= true
            state.status.errorMessage ??= action.payload ?? null
            state.status.searched= false
            state.status.loading= false
        }),
        searchFetch: create.asyncThunk.withTypes<{rejectValue: string}>()(
            async (nameCity: string, thunkApi)=>{
                try {
                const answer= await searchCity(nameCity)
                return answer
                } catch {
                    return hundleErrorMessage(thunkApi, 'ошибка получения городов с сервера')
                }
            },

             {
                pending: (state)=> {            
                    state.status.loading= true
                    state.status.error= false
                    state.status.searched= false
                    state.status.errorMessage= null},
                fulfilled : (state, action)=> {
                    state.data= action.payload.data
                    state.status.error= false
                    state.status.searched= true
                    state.status.errorMessage= null
                },
                rejected : (state, action)=> { 
                    state.status.error= true
                    state.status.searched= false
                    state.status.errorMessage ??= action.payload ?? null
                },
                settled: (state)=>{
                    state.status.loading= false
                },
                options: {
                    condition: (CityName, thunkApi)=>{
                        const state= thunkApi.getState() as {citiesState: AnswerSearch}
                        if(!CityName){
                            return false
                        }
                        return !state.citiesState.status.loading
                    }
                }
            }
        )
    })
})
export default citySlices.reducer
export const {searchFetch, getError}= citySlices.actions


