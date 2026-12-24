import type { NavigateFunction } from "react-router-dom";
import type { AppDispath } from "../API/store";
import { getError } from "./citysSlices";
import { searchFetch } from "./citysSlices";

export   async function getCitys(data: {city: string}, dispatch: AppDispath, navigate: NavigateFunction) {
    try{
      await dispatch(searchFetch(data.city)).unwrap();
      navigate(`/cities/${data.city}`)
  }
    catch{
      navigate(`/error`)
      dispatch(getError('ошибка отправки на сервер'))
    }
  }

