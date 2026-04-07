import React from 'react';
import './Gallery.css';

const Gallery = () => {
  return (
    <section className="gallery-section">
      <div className="container">
        <div className="gallery-header">
          <h2>Nossa Variedade</h2>
          <p style={{color: 'var(--color-text-muted)', marginTop: '1rem', fontSize: '1.2rem'}}>
            Do rodízio de pizza ao sushi, nós temos o melhor de cada especialidade.
          </p>
        </div>

        <div className="gallery-grid">
          <div className="gallery-item">
            <img src="/pizzas.jpg" alt="Pizzas Artesanais" />
            <div className="gallery-caption">
              <p>Experiência</p>
              <h4>Pizzas Artesanais</h4>
            </div>
          </div>
          
          <div className="gallery-item">
            <img src="/Comida_Japonesa.jpeg" alt="Comida Japonesa" />
            <div className="gallery-caption">
              <p>Tradição</p>
              <h4>Comida Japonesa</h4>
            </div>
          </div>

          <div className="gallery-item">
            <img src="/espetinhos.jpg" alt="Espetinhos" />
            <div className="gallery-caption">
              <p>Churrasco</p>
              <h4>Espetinhos Variados</h4>
            </div>
          </div>
          
          <div className="gallery-item">
            <img src="/mini_burguer.jpg" alt="Mini Burguers" />
            <div className="gallery-caption">
              <p>Sabor</p>
              <h4>Mini Burguers</h4>
            </div>
          </div>

          <div className="gallery-item">
            <img src="/sobremesas.jpg" alt="Sobremesas" />
            <div className="gallery-caption">
              <p>Doçura</p>
              <h4>Sobremesas</h4>
            </div>
          </div>

          <div className="gallery-item">
            <img src="/bebida.jpg" alt="Bebidas e Drinks" />
            <div className="gallery-caption">
              <p>Refrescância</p>
              <h4>Bebidas e Drinks</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
