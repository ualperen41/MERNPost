import axios from "axios"
import { toast } from "react-toastify"




export const registerAction = (authData) => async(dispatch) => {
try {
    const {data} = await axios.post("http://localhost:5001/register", authData)
    
    console.log("Response:", data)

    dispatch({type:"REGISTER", payload: data})
    
    toast.success("Kayıt başarılı!", {
        position:"top-right",
        autoClose:5000,
    })

    window.location="/"
} catch (error) {
    toast.error(error?.response?.data?.msg, {
        position:"top-right",
        autoClose:5000,
    })
}
}

export const loginAction = (authData) => async(dispatch) => {
try {
    const {data} = await axios.post("http://localhost:5001/login", authData)

    dispatch({type:"LOGIN", payload: data})
    
    toast.success("Giriş başarılı!", {
        position:"top-right",
        autoClose:5000,
    })

    window.location = "/"
} catch (error) {
    toast.error(error?.response?.data?.msg, {
        position:"top-right",
        autoClose: 5000,
    })
}
}