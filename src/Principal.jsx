import { Route, Routes, Link } from 'react-router-dom';
import './estiloprincipal.css';
import Pag1 from './Pag1.jsx';
import Pag2 from './Pag2.jsx';
import Pag3 from './Pag3.jsx';
import Pag4 from './Pag4.jsx';
import Pag5 from './Pag5.jsx';

function Principal() {
    return (
        <div className="padre">
            <div className="titulo">
                <h1>"ESCAPES Y SALIDAS"</h1>
                <h1>NAVIDAD EN LA PAZ, BOLIVIA</h1>
                <h2>Feliz Navidad les deseamos en 2026</h2>
            </div>

            <div className="menu">
                <ul>
                    <li><Link to="/">Inicio</Link></li>
                    <li><Link to="/carrusel">Imagenes</Link></li>
                    <li><Link to="/galeria">lugares para Visitar</Link></li>
                    <li><Link to="/regalos">Ascesoria Rapida</Link></li>
                    <li><Link to="/carta">Recomendaciones</Link></li>
                </ul>
            </div>

            <div className="contenido">
                <Routes>
                    <Route path="/" element={<Pag1 />} />
                    <Route path="/carrusel" element={<Pag2 />} />
                    <Route path="/galeria" element={<Pag3 />} />
                    <Route path="/regalos" element={<Pag4 />} />
                    <Route path="/carta" element={<Pag5 />} />
                </Routes>
            </div>

            <div className="redes">
                <h3>REDES SOCIALES</h3>
                <p>Síguenos para más en:</p>
                <ul>
                    <li>Facebook: /EscapesySalidasLpOficial</li>
                    <li>Instagram: @EscapesySalidasLp</li>
                    <li>TikTok: @EscapesySalidasLp</li>
                </ul>
            </div>

            <div className="piedepagina">
                <p>Hecho por: Franco Anibal Dorado Choque</p>
            </div>
        </div>
    );
}
export default Principal;