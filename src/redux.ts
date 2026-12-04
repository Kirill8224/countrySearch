import type { AnswerSearch } from "./types";
import { searchCity } from "./API/SearchCity";
import { createAppSlice } from "./createAppSlice";
import { hundleErrorMessage } from "./API/hundleErrorMessage";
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
        searchFetch: create.asyncThunk.withTypes<{rejectValue: string}>()(
            async (nameCity: string, thunkApi)=>{
                try {
                const answer= await searchCity(nameCity)
                return answer
                } catch {
                    return hundleErrorMessage(thunkApi, 'ошибка получения городов с сервера')
                }
            }, {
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
                    condition: (BookName, thunkApi)=>{
                        const state= thunkApi.getState() as {citiesState: AnswerSearch}
                        if(!BookName){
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
export const {searchFetch}= citySlices.actions


