import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispath } from "./API/store";
import type { User } from '@supabase/supabase-js';
export const useAppDispatch= useDispatch.withTypes<AppDispath>()
export const useAppSelector= useSelector.withTypes<RootState>()

export type  CityData ={
    alternate_names: {
      ru: string;
    };
    ascii_name: string;
    country_code: string;
    feature_class: string;
    feature_code: string;
    id: number;
    latitude: number;
    longitude: number;
    name: string;
    population: number;
    timezone_id: string;
  }
  
export type AnswerSearch= {
    data: CityData[],
    status: {
    loading: boolean,
    error: boolean,
    searched: boolean,
    errorMessage: string | null}
}

export type AnswerResponse= {
  data: CityData[],
  meta:{ 
    count: number,
    has_more: boolean}
}

export type AuthState = {
  user: User | null | undefined;
  loading: boolean;
  error: string | null;
  registered: boolean;
};