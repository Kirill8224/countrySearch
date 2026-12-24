import { useState } from "react";
import { useAppSelector, type CityData, useAppDispatch } from "../types";
import {  Button } from "@mui/material";
import { SetCity } from "./City";
import { millionPlusCity } from "../API/selectors";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { searchFetch } from "../bbl/citysSlices";

export function CitysGet(){
    const citys: CityData[]= useAppSelector((state)=>{return state.citiesState.data})
    const [million, setMillion]= useState<boolean>(false)
    const bigCity= millionPlusCity(citys)
    const {nameCity}= useParams()
    const searched= useAppSelector((state)=> state.citiesState.status.searched)
    const loading= useAppSelector((state)=> state.citiesState.status.loading)
    const dispatch= useAppDispatch()
    useEffect(()=>{
        if(!searched && nameCity){
            dispatch(searchFetch(nameCity)).unwrap()
        }
    }, [searched])
    if(loading){
        return(<h1>загрузка</h1>)
    }
    if(citys.length >= 1){
    return(<div>
        <Button onClick={()=>{setMillion(true)}}>города-миллионники</Button>
        {
        million && bigCity.length > 0 ? bigCity.map((stadt)=>{return(<SetCity city= {stadt} key={stadt.id}/>)}) : citys.map((stadt)=>{return(<SetCity city= {stadt} key={stadt.id}/>)})
    }
    </div>
)}
    else{
        return <h1>городов с похожим названием не найдено..</h1>
    }
}

