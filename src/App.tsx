import "./App.css";
import { ErrorMess } from "./UI/ErrorMessage";
import { SearchCitys } from "./UI/SearchCitys";
import { useAppSelector } from "./types";
import { Routes, Route } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { CitysGet } from "./UI/Citys";
import { Registration } from "./UI/Registration";

function App() {
  const errorMessage = useAppSelector((state) => state.citiesState.status.errorMessage);
  return (
    <>
    <NavLink to={'/'}>на главную</NavLink>
      <Routes>
        <Route path="/registration" element={<Registration text={"регистрация"}/>}></Route>
        <Route path="/" element= {<SearchCitys />}></Route>
        <Route path="/error" element={<ErrorMess message={errorMessage}/>}></Route>
        <Route path="/cities/:nameCity" element={<CitysGet />}></Route>
      </Routes>

    </>
  );
}

export default App;
