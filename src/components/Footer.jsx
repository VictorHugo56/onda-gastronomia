import React from 'react';
import './Footer.css';
import { MapPin, Phone, Clock } from 'lucide-react';

const InstagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Footer = () => {
  return (
    <footer id="location" className="footer-section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-logo-container">
              <img src="/logo_sem_fundo.jpeg" alt="Logo Onda Gastronomia" className="footer-logo-img" />
              <div className="footer-logo">Onda <span>Gastronomia</span></div>
            </div>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
              O melhor All Inclusive da Baixada Santista. Venha viver uma experiência gastronômica inesquecível.
            </p>
            <div style={{ display: 'flex', gap: '1rem', fontWeight: 'bold' }}>
              <a href="https://www.instagram.com/ondagastronomiapizzaria/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <InstagramIcon />
                INSTAGRAM
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Endereço & Contato</h4>
            <div className="contact-item">
              <MapPin size={20} />
              <div>
                <strong>Localização</strong><br />
                R. 11 de Junho, 209 - Boa Vista<br />
                São Vicente/SP
              </div>
            </div>
            <div className="contact-item">
              <Phone size={20} />
              <div>
                <strong>Telefone/WhatsApp</strong><br />
                (13) 99627-0105
              </div>
            </div>

            <div className="map-container">
              <iframe 
                src="https://maps.google.com/maps?q=Onda%20Gastronomia%20Pizzaria%20R.%2011%20de%20Junho,%20209%20-%20Boa%20Vista,%20S%C3%A3o%20Vicente&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização do Restaurante no Google Maps"
              ></iframe>
            </div>
          </div>

          <div className="footer-col">
            <h4>Horários de Funcionamento</h4>
            <div className="contact-item">
              <Clock size={20} />
              <div style={{ width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
                  <strong>Almoço (Self Service)</strong>
                  <span>11h às 16h</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
                  <strong>Jantar (Rodízio)</strong>
                  <span>18h às 23h</span>
                </div>
                <div style={{ color: 'var(--color-accent)', fontSize: '0.85rem' }}>
                  * Sexta e Sábado até as 00h
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Onda Gastronomia & Pizzaria. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
