import type { NavigateFunction } from "react-router-dom";
import type { AppDispath } from "../API/store";
import { getError } from "../redux";
import { searchFetch } from "../redux";
import {z} from "zod"

export   async function getCitys(data: {city: string}, dispatch: AppDispath, navigate: NavigateFunction) {
    try{
        const citySchema= z.string().min(2).max(51)
    const res=  citySchema.safeParse(data.city)
    if(res.success){
      await dispatch(searchFetch(data.city)).unwrap();
      navigate(`/cities/${data.city}`)}
    else{alert(`название должно быть от 2 до 52 символов (${res.error.issues[0].message})`)
      console.dir(res.error)
    }
  }
    catch{
      navigate(`/error`)
      dispatch(getError('ошибка отправки на сервер'))
    }
  }

