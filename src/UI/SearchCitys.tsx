
import { TextField, Button } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../types";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { getCitys } from "../bbl/getCitysLogic";

export function SearchCitys() {
  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.citiesState.status.loading);
  const navigate= useNavigate()
  const {register, handleSubmit}= useForm<{city: string}>()
  const handleClick= (data: {city: string})=>{getCitys(data, dispatch, navigate)}
  return (
    <>
    <form action="" onSubmit={handleSubmit(handleClick)}>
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

