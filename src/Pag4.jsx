import { useState } from 'react';

function Pag4() {
    const [presupuesto, setPresupuesto] = useState(0);

    const aumentar = (monto) => {
        setPresupuesto(presupuesto + monto);
    };

    const reiniciar = () => {
        setPresupuesto(0);
    };

    return (
        <div>
            <h2>Asesoría de Paseos Navideños</h2>
            <p>Aumenta tu presupuesto con los botones para ver qué planes y lugares puedes disfrutar:</p>

            <h3 className="my-3">Presupuesto actual: {presupuesto} Bs.</h3>

            <div className="mb-4">
                <button className="btn btn-success me-2" onClick={() => aumentar(10)}>+ 10 Bs.</button>
                <button className="btn btn-success me-2" onClick={() => aumentar(20)}>+ 20 Bs.</button>
                <button className="btn btn-success me-2" onClick={() => aumentar(50)}>+ 50 Bs.</button>
                <button className="btn btn-secondary" onClick={reiniciar}>Reiniciar</button>
            </div>

            <div className="card p-3">
                <h4>Planes y lugares recomendados:</h4>
                <ul>
                    <li>
                        <strong>Visitar la Plaza Murillo y ver los nacimientos gigantes (0 - 15 Bs.):</strong> Ideal para pasear viendo las luces, admirar los nacimientos gigantes y los ardornos que iluminan la plaza
                    </li>

                    {presupuesto >= 15 && (
                        <li>
                            <strong>Feria navideña y comer api con pastel (15 - 35 Bs.):</strong> Recorre los puestos de la feria navideña, compra adornos y disfruta de un api con pastel, si vale la pena
                        </li>
                    )}

                    {presupuesto >= 20 && (
                        <li>
                            <strong>Visita al estadio y paseo por el Prado iluminado (20 - 45 Bs.):</strong> Camina por las inmediaciones del estadio o disfruta de las luces del Prado mientras la noche cae y la ciudad se ilumina con la magia de la Navidad.
                        </li>
                    )}

                    {presupuesto >= 30 && (
                        <li>
                            <strong>Parque de las Culturas (30 - 50 Bs.):</strong> Un espacio ideal para pasear, tomar fotos y disfrutar de actividades programadas durante la temporada navideña.
                        </li>
                    )}

                    {presupuesto >= 50 && (
                        <li>
                            <strong>Disfrutar de una picana navideña (50 Bs. o más):</strong> Perfecto para compartir un plato tradicional navideño en familia o con amigos, aunque sea un poco caro, el sabor vale la pena.
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
}

export default Pag4;