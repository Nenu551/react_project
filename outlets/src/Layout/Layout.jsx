import { Link, Outlet } from 'react-router-dom'
import Login from '../component/Login'
import "./Layout.css";

const Layout = () => {
  return (
    <>
        <nav>
          <Link to='/home'>Home</Link>
          <Link to='/about' >About</Link>
          <Link to='/contact'>Contact</Link>
        </nav>
        <main>
          <Outlet/>
        </main>
        <footer>
          <h3>This is footer</h3>
        </footer>
    </>
  )
}

export default Layout