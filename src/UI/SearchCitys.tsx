
import { TextField, Button } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../types";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { getCitys } from "../bbl/getCitysLogic";
import { citySchema } from "../bbl/citySchema";
import { zodResolver } from "@hookform/resolvers/zod";

export function SearchCitys() {
  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.citiesState.status.loading);
  const navigate= useNavigate()
  const {register, handleSubmit, formState}= useForm<{city: string}>({resolver: zodResolver(citySchema)})
  const handleClick= (data: {city: string})=>{getCitys(data, dispatch, navigate)}
  return (
    <>
    <form action="" onSubmit={handleSubmit(handleClick)}>
      <TextField error={!!formState.errors.city} helperText={formState.errors.city?.message} {...register('city')}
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

