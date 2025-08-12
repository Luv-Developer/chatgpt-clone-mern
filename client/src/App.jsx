import React from "react"
import Login from "./Components/Login.jsx"
import Register from "./Components/Register.jsx"
import Profile from "./Components/Profile.jsx"
import Homepage from "./Components/Homepage.jsx"
import {BrowserRouter,Routes,Route} from "react-router-dom"
const app = () =>{
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path = "/" element = {<Homepage/>}></Route>
      <Route path = "/login" element = {<Login/>}></Route>
      <Route path = "/register" element = {<Register/>}></Route>
      <Route path = "/profile" element = {<Profile/>}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}
export default app 