import { useState } from "react";
import { TextField, Button } from "@mui/material";
import { searchFetch } from "../redux";
import { useAppDispatch, useAppSelector } from "../types";
import { useNavigate } from "react-router-dom";

export function SearchCitys() {
  const dispatch = useAppDispatch();
  const [nameCity, setNameCity] = useState<string>("");
  const loading = useAppSelector((state) => state.citiesState.status.loading);
  const navigate= useNavigate()
  async function getCitys() {
    try{
    await dispatch(searchFetch(nameCity)).unwrap();
    navigate(`/cities/${nameCity}`)
  }
    catch{
      navigate(`/error`)
    }
  }
  return (
    <>
      <TextField
        onChange={(e) => {
          setNameCity(e.target.value);
        }}
        sx={{ m: 1 }}
        label="название города"
        placeholder="пример: Belgorod"
      />
      <Button
      disabled= {loading}
        onClick={() => { 
          getCitys();
        }}
        variant="contained"
        color="success"
      >
        искать город
      </Button>
      {loading && <h1>загрузка</h1>}
    </>
  );
}

