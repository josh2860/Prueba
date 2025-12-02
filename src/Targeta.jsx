import './App.css'
function Targeta(props) {

    return (
        <>
            <div className="card">
                <img src={props.ruta} className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">{props.titulo}</h5>
                    <p className="card-text">{props.contenido}</p>
                    
                    <a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target={"#"+props.id_targeta}>Go somewhere</a>


                </div>
            </div>

            <div className="modal fade" id={props.id_targeta} tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">{props.titulo} id: {props.id_targeta}</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            {props.contenido}
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" className="btn btn-primary">Save changes</button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Targeta