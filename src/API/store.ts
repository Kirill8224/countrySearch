import { configureStore } from "@reduxjs/toolkit";
import cityRedux from "../bbl/citysSlices";
import  authSlice from "../bbl/authSice";
export const store= configureStore({
    reducer: {
        citiesState: cityRedux,
        authState: authSlice
    }}
)
export type RootState= ReturnType<typeof store.getState>
export type AppDispath= typeof store.dispatch

