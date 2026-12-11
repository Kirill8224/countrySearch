
import { TextField, Button } from "@mui/material";
import { searchFetch } from "../redux";
import { useAppDispatch, useAppSelector } from "../types";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {z} from "zod"
import { getError } from "../redux";

export function SearchCitys() {
  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.citiesState.status.loading);
  const navigate= useNavigate()
  const {register, handleSubmit}= useForm<{city: string}>()
  const citySchema= z.string().min(2).max(51)
  async function getCitys(data: {city: string}) {
    try{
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
  return (
    <>
    <form action="" onSubmit={handleSubmit(getCitys)}>
      <TextField {...register('city')}
        sx={{ m: 1 }}
        label="название города"
        placeholder="пример: Belgorod"
      />
      <Button type="submit"
      disabled= {loading}
        variant="contained"
        color="success"
      >
        искать город
      </Button>
      </form>
      {loading && <h1>загрузка</h1>}
    </>
  );
}

