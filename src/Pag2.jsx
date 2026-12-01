function Pag2() {
    return (
        <div>
            <h2>Lugares en La Paz,</h2>
            <div id="carouselExample" className="carousel slide">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="https://cdn.bolivia.com/sdi/2025/12/04/el-alto-ya-vive-la-navidad-tras-encender-el-arbol-navideno-en-la-terminal-metropolitana-1314015-1.jpg" className="d-block w-100 object-fit-cover" style={{ height: '500px' }} alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src="https://cdn.bolivia.com/sdi/2024/11/26/inauguran-la-feria-navidena-2024-en-la-paz-1264112.jpg" className="d-block w-100 object-fit-cover" style={{ height: '500px' }} alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeRh8Ew7dj0Aq2tDj9EJQcSUKaKnTl-i18u5UN6O2gRw&s=10" className="d-block w-100 object-fit-cover" style={{ height: '500px' }} alt="..." />
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    );
}
export default Pag2;