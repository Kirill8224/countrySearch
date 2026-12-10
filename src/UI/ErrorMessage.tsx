import { Typography } from "@mui/material"
export const ErrorMess = ({message}:{message: string | null | undefined}) => {
    if(message){
        return(<Typography variant="h1" color="error">{message}.</Typography>)
    }
    else{
        return(<Typography variant="h1" color="error">неизвестная ошибка</Typography>)
    }
}
