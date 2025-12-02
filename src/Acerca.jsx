import Targeta from "./Targeta"
function Acerca() {

  return (
    <>
      <div>
        <h1>hola acerca</h1>
      </div>

      <div className="contenedor1">
        <Targeta ruta="public\im1.jpg" titulo="Targeta de prueba" contenido="Espero que haya algo..." id_targeta="modal1"></Targeta>
        <Targeta ruta="public\im1.jpg" titulo="Targeta de prueba" contenido="Espero que haya algo..." id_targeta="modal2"></Targeta>
        <Targeta ruta="public\im1.jpg" titulo="Targeta de prueba" contenido="Espero que haya algo..." id_targeta="modal3"></Targeta>
        <Targeta ruta="public\im1.jpg" titulo="Targeta de prueba" contenido="Espero que haya algo..." id_targeta="modal4"></Targeta>
        <Targeta ruta="public\im2.jpg" titulo="Targeta de final" contenido="aqui es el finn..." id_targeta="modal5"></Targeta>
      </div>
    </>
  )
}

export default Acerca