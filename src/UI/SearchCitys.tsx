import { useState } from "react";
import { TextField, Button } from "@mui/material";
import { searchFetch } from "../redux";
import { CitysGet } from "./Citys";
import { useAppDispatch, useAppSelector } from "../types";

export function SearchCitys() {
  const dispatch = useAppDispatch();
  const [nameCity, setNameCity] = useState<string>("");
  const loading = useAppSelector((state) => state.citiesState.status.loading);
  const searched = useAppSelector((state) => state.citiesState.status.searched);
  const errorMessage: string | null= useAppSelector((state)=>state.citiesState.status.errorMessage)
  async function getCitys() {
    await dispatch(searchFetch(nameCity));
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
      {searched && <CitysGet />}
      {errorMessage && <h1 style={{ color: "red" }}>{errorMessage}</h1>}
      {loading && <h1>загрузка</h1>}
    </>
  );
}

