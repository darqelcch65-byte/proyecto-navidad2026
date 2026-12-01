function Pag5() {
    return (
        <div>
            <h2>Envía tus recomendaciones</h2>
            <p>¿Tienes alguna idea de cómo mejorar la experiencia navideña en La Paz? ¡Compártela con nosotros!</p>
            <form>
                <div className="mb-3">
                    <label className="form-label">Tu Nombre:</label>
                    <input type="text" className="form-control" placeholder="Escribe tu nombre" />
                </div>
                <div className="mb-3">
                    <label className="form-label">Comentario o lugar recomendado:</label>
                    <textarea className="form-control" rows="3" placeholder="escribe tus opiniones o el lugar que recomendarias para estas fechas"></textarea>
                </div>
                <button type="button" className="btn btn-primary">Enviar Recomendación</button>
            </form>
        </div>
    );
}
export default Pag5;