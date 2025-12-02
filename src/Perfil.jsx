function Perfil() {

  return (
    <>
        <div>
            <h1>hola perfil</h1>

        </div>

        <div class="input-group mb-3">
            <span class="input-group-text" id="basic-addon1">@</span>
            <input type="text" class="form-control" placeholder="Nombre de usuario" aria-label="Username" aria-describedby="basic-addon1"/>
        </div>

        <div class="input-group mb-3">
            <input type="text" class="form-control" placeholder="Correo de usuario" aria-label="Recipient's username" aria-describedby="basic-addon2"/>
            <span class="input-group-text" id="basic-addon2">@example.com</span>
        </div>



        <div class="input-group">
            <span class="input-group-text">Detalles</span>
            <textarea class="form-control" aria-label="With textarea"></textarea>
        </div>   
    </>
  )
}

export default Perfil