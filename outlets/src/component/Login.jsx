import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = ({setIsLogin }) => {
    const navigate = useNavigate();
    return (
        <div>
            <input
                type='text' placeholder='Enter Your UserName'/>
                <button>Login</button>
        </div>
    )
}

export default Login