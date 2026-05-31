import React, { useEffect } from 'react'
import {Outlet, useNavigate } from 'react-router-dom'

const ProtectedRouter = ({ isLogin }) => {
    const navigate = useNavigate();
  useEffect(() => {
    if(!isLogin){
        navigate("/login")
    }
  }, [isLogin])

  return isLogin ? <Outlet /> : navigate("/login")
}
  
export default ProtectedRouter