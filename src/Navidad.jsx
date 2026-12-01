import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './Style.css'

const paginas = ['Inicio', 'Galería', 'Tradiciones', 'Estado', 'Contacto']
const fotos = ['/1.png', '/2.png', '/3.png', '/4.png', '/5.png', '/6.png']

function Tarjeta({ titulo, texto }) {
  return (
    <article className="card tarjeta">
      <div className="card-body">
        <h3 className="card-title">{titulo}</h3>
        <p className="card-text">{texto}</p>
      </div>
    </article>
  )
}

function Navidad() {
  const [pagina, setPagina] = useState(0)
  const [listo, setListo] = useState(false)

  return (
    <div className="navidad">
      <header className="encabezado">
        <h1>Navidad</h1>
        <nav className="menu" aria-label="Menú principal">
          {paginas.map((nombre, indice) => (
            <button
              type="button"
              className={pagina === indice ? 'activo' : ''}
              onClick={() => setPagina(indice)}
              key={nombre}
            >
              {nombre}
            </button>
          ))}
        </nav>
      </header>

      <main className="distribucion">
        <div className="contenido">
        {pagina === 0 && (
          <section>
            <h2>¡Feliz Navidad!</h2>
            <p>
              La Navidad es una época para compartir momentos especiales con la familia y los amigos.
              Las luces, los adornos y las reuniones llenan estas fechas de alegría.
            </p>
            <p>
              En este sitio encontrarás imágenes navideñas, buenos deseos y algunas tradiciones para
              celebrar juntos.
            </p>
            <div className="inicio">
              <Tarjeta titulo="Bienvenidos" texto="Celebremos juntos esta época especial." />
              <Tarjeta titulo="Buenos deseos" texto="Que la alegría y la paz acompañen estas fiestas." />
            </div>
          </section>
        )}

        {pagina === 1 && (
          <section>
            <h2>Galería navideña</h2>
            <img className="imagen-galeria" src="/galerianav.png" alt="Decoración navideña" />
            <div id="carrusel-navidad" className="carousel slide carrusel" data-bs-ride="carousel">
              <div className="carousel-indicators">
                {fotos.map((foto, indice) => (
                  <button
                    type="button"
                    data-bs-target="#carrusel-navidad"
                    data-bs-slide-to={indice}
                    className={indice === 0 ? 'active' : ''}
                    aria-current={indice === 0 ? 'true' : undefined}
                    aria-label={`Foto ${indice + 1}`}
                    key={foto}
                  />
                ))}
              </div>
              <div className="carousel-inner">
                {fotos.map((foto, indice) => (
                  <div className={`carousel-item ${indice === 0 ? 'active' : ''}`} key={foto}>
                    <img src={foto} alt={`Foto navideña ${indice + 1}`} />
                  </div>
                ))}
              </div>
              <button className="carousel-control-prev" type="button" data-bs-target="#carrusel-navidad" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true" />
                <span className="visually-hidden">Anterior</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#carrusel-navidad" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true" />
                <span className="visually-hidden">Siguiente</span>
              </button>
            </div>
          </section>
        )}

        {pagina === 2 && (
          <section>
            <h2>Tradiciones</h2>
            <p>
              Decorar el árbol, compartir una cena y dar regalos son algunas de las costumbres que
              hacen especial la celebración navideña.
            </p>
          </section>
        )}

        {pagina === 3 && (
          <section>
            <h2>Estado</h2>
            <div className="card estado">
              <div className="card-body">
                <p>{listo ? '¡Todo listo para celebrar!' : 'La celebración está en preparación.'}</p>
                <button className="btn btn-danger" type="button" onClick={() => setListo(!listo)}>
                  {listo ? 'Cambiar estado' : 'Marcar como listo'}
                </button>
              </div>
            </div>
          </section>
        )}

        {pagina === 4 && (
          <section>
            <h2>Contacto</h2>
            <p className="text-center">Gracias por visitar nuestro sitio navideño.</p>
          </section>
        )}
        </div>
        <aside className="redes">
          <h2>Redes sociales</h2>
          <a href="https://www.facebook.com/">Facebook</a>
          <a href="https://www.instagram.com/">Instagram</a>
          <a href="https://www.youtube.com/">YouTube</a>
        </aside>
      </main>

      <footer className="pie">
        <p>Cristopher Alexis Yujra Ticona</p>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<Navidad />)

export default Navidad
