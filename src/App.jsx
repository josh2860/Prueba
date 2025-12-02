
import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Principal from './Principal'
import Cursos from './Cursos'
import Perfil from './Perfil'
import Acerca from './Acerca'

function App() {

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-light">
        <div className="container-fluid">
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                {/* <a className="nav-link active" aria-current="page" href="/">Principal</a> */}
                <Link className='nav-link active' to="/">Principal</Link>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="/cursos">Cursos</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="/perfil">Perfil</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="/acerca_de">Acerca de</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path='/' element={<Principal></Principal>}></Route>
        <Route path='/cursos' element={<Cursos></Cursos>}></Route>
        <Route path='/perfil' element={<Perfil></Perfil>}></Route>
        <Route path='/acerca_de' element={<Acerca></Acerca>}></Route>
      </Routes>

      <div className="btn-toolbar" role="toolbar" aria-label="Toolbar with button groups">
        <div className="btn-group me-2" role="group" aria-label="First group">
          <Link to="/" className="btn btn-primary">1</Link>
          <Link to="/cursos" className="btn btn-primary">2</Link>
          <Link to="/perfil" className="btn btn-primary">3</Link>
          <Link to="/acerca_de" className="btn btn-primary">4</Link>
          
        </div>

      </div>

    </>

  )
}

export default App
