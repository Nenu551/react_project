import { Route, Routes } from 'react-router-dom'
import About from './component/About'
import Contact from './component/Contact'
import Home from './component/Home'
import Layout from './Layout/Layout'
import Login from './component/Login'
import { useState } from 'react'
import ProtectedRouter from './component/ProtectedRouter'

const App = () => {
  const [username, setUserName] = useState('');
  const [isLogin, setIsLogin] = useState(false);
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route path='/' element={<Home />}></Route>
        <Route path='/home' element={<Home />}></Route>
        <Route path='/login' element={<Login setUserName={setUserName} setIsLogin={setIsLogin} isLogin = {isLogin} />}></Route>
        <Route element={<ProtectedRouter isLogin={isLogin} />}>
          <Route path='/about' element={<About />}></Route>
          <Route path='/contact' element={<Contact />}></Route>
        </Route>
      </Route>

    </Routes>
  )
}

export default App