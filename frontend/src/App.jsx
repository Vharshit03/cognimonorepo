import { Button } from "@/components/ui/button"
import { Routes, Route, Navigate } from "react-router";
import Signup from "./pages/Signup";
import Homepage from "./pages/Homepage";
import Login from "./pages/Login";
import { useSelector,useDispatch } from "react-redux";
import { checkAuth } from "./authSlice";
import { useEffect } from "react";

function App() {

  const {isAuthenticated} = useSelector((state)=> state.auth)
  const Dispatch = useDispatch();

  useEffect(()=>{
   Dispatch(checkAuth())
  },[Dispatch]);


  return (
    <>
    <Routes>
      <Route path="/" element={isAuthenticated? <Homepage></Homepage>:<Navigate to="/signup"/>}></Route>
      <Route path="/signup" element={isAuthenticated? <Homepage></Homepage>:<Signup></Signup>}></Route>
      <Route path="/login" element={isAuthenticated?<Homepage></Homepage>:<Login></Login>}></Route>
    </Routes>
    </>
  )
}

export default App
