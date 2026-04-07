import React from 'react';
import './Offers.css';
import { Clock, Utensils, Zap, Star, CircleCheck } from 'lucide-react';

const Offers = () => {
  return (
    <section id="offers" className="offers-section">
      <div className="container">
        <div className="offers-header">
          <span className="offers-subtitle">Nossos Preços</span>
          <h2>A Fartura que Cabe no Bolso</h2>
        </div>
        
        <div className="offers-grid">
          {/* Almoço Card */}
          <div className="offer-card glass-panel">
            <div className="offer-icon">
              <Zap size={32} />
            </div>
            <h3>Almoço Rápido</h3>
            <div className="offer-price">
              <span>R$</span> 23,99
            </div>
            <p className="offer-desc">A melhor opção para quem precisa de agilidade e qualidade no dia a dia.</p>
            
            <ul className="offer-features">
              <li><CircleCheck size={18} className="feature-icon"/> Self Service Completo</li>
              <li><CircleCheck size={18} className="feature-icon"/> Variedade de saladas</li>
              <li><CircleCheck size={18} className="feature-icon"/> Opções de carnes e guarnições</li>
              <li><CircleCheck size={18} className="feature-icon"/> <Clock size={16} style={{marginRight: 4}}/> Das 11h às 16h</li>
            </ul>
            
            <a href="#location" className="btn btn-accent" style={{width: '100%'}}>
              Vir Almoçar
            </a>
          </div>

          {/* Jantar Card */}
          <div className="offer-card glass-panel premium">
            <div className="offer-icon">
              <Star size={32} />
            </div>
            <h3>Jantar Completo</h3>
            <div className="offer-price">
              <span>R$</span> 69,90 <span style={{fontSize: '1.2rem', color: '#fff', fontWeight: 'bold'}}>/ Seg a Qui</span>
            </div>
            <div className="offer-price" style={{marginTop: '0.5rem'}}>
              <span>R$</span> 99,90 <span style={{fontSize: '1.2rem', color: '#fff', fontWeight: 'bold'}}>/ Sex a Dom</span>
            </div>
            <p className="offer-desc">Rodízio Tudo Incluso. O verdadeiro festival de sabores toda noite.</p>
            
            <ul className="offer-features">
              <li><CircleCheck size={18} className="feature-icon"/> Pizzas Artesanais e Doces</li>
              <li><CircleCheck size={18} className="feature-icon"/> Buffet de Comida Japonesa (Sushi)</li>
              <li><CircleCheck size={18} className="feature-icon"/> Espetinhos e Mini Burguers</li>
              <li><CircleCheck size={18} className="feature-icon"/> <Clock size={16} style={{marginRight: 4}}/> Das 18h às 23h</li>
            </ul>
            
            <a href="#location" className="btn btn-primary" style={{width: '100%'}}>
              Experiência Completa
            </a>
          </div>
        </div>

        <div className="offers-info">
          <h4>👦👧 Valores para Crianças (Kids)</h4>
          <p>
            <strong>0 a 4 anos:</strong> Entrada Grátis &nbsp; | &nbsp; 
            <strong>5 a 11 anos:</strong> R$ 39,90 &nbsp; | &nbsp; 
            <strong>12 anos ou mais:</strong> Valor integral
          </p>
        </div>
      </div>
    </section>
  );
};

export default Offers;
