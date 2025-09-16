import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router"
import { Button } from '@/components/ui/button'
import {logoutUser} from "../authSlice"


const Homepage = () => {

  const {isAthenticated} = useSelector((state)=> state.auth)
  const dispatch = useDispatch()
  const Navigate = useNavigate()

  document.documentElement.classList.add('dark')

  useEffect(()=>{
  Navigate('/')
  },[isAthenticated])

  const onSubmit=()=>{
    dispatch(logoutUser())
  }

  return (
    <>
    <div>Homepage</div>
    <Button onClick={onSubmit} type="submit" className="fixed top-4 right-4 z-20">Logout</Button>
    </>
  )
}

export default Homepage