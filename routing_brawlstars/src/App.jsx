import './App.css'
import { NavLink } from "react-router";


function App() {
  

  return (
    <>
    <h1>szia</h1>
    <main>
      <NavLink to={`brawler/${cucli}`}>
      </NavLink>
      <Outlet />
    </main>
    </>
  )
}

export default App
