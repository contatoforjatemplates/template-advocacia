import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Facebook,
  Gavel,
  House,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Scale,
  ShieldCheck,
  Users,
  X,
  Linkedin,
} from 'lucide-react';

const TikTok = ({ size = 16, className = '' }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .59.04.86.13V9.4a6.33 6.33 0 0 0-1-.05A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V8.69a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.12z" />
  </svg>
);


const whatsappNumber = '5511987654321';
const phoneDisplay = '(11) 3456-7890';
const whatsappDisplay = '(11) 98765-4321';
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá, gostaria de agendar uma consulta.')}`;

const practiceAreas = [
  { title: 'Direito Civil', description: 'Soluções eficazes para questões do dia a dia.', icon: Gavel },
  { title: 'Direito Trabalhista', description: 'Defesa dos direitos de empregadores e empregados.', icon: Users },
  { title: 'Direito Empresarial', description: 'Assessoria jurídica completa para sua empresa.', icon: BriefcaseBusiness },
  { title: 'Direito Tributário', description: 'Planejamento e defesa em questões tributárias.', icon: Scale },
  { title: 'Direito Imobiliário', description: 'Segurança jurídica para negócios imobiliários.', icon: House },
  { title: 'Direito de Família', description: 'Resolução humanizada para questões familiares.', icon: Users },
];

const testimonials = [
  { quote: 'Profissionais excepcionais! Resolveram meu caso com rapidez e eficiência. Atendimento humanizado e resultado acima das expectativas.', name: 'Carla Mendes', role: 'Empresária', image: 'https://images.pexels.com/photos/25651531/pexels-photo-25651531.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { quote: 'Equipe altamente qualificada e comprometida. Me senti seguro durante todo o processo. Recomendo a todos!', name: 'Roberto Santos', role: 'Diretor Comercial', image: 'https://images.pexels.com/photos/26150470/pexels-photo-26150470.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { quote: 'Excelência em atendimento e profundo conhecimento jurídico. Parceria que faz toda a diferença nos negócios.', name: 'Juliana Costa', role: 'CEO', image: 'https://images.pexels.com/photos/33680700/pexels-photo-33680700.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

function Brand() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <Scale size={28} strokeWidth={1.25} />
      <span className="brand-copy"><strong>Martins &amp; Oliveira</strong><small>Advogados Associados</small></span>
    </span>
  );
}

function GoldButton({ children, onClick, className = '', type = 'button' }: { children: React.ReactNode; onClick?: () => void; className?: string; type?: 'button' | 'submit' }) {
  return <button type={type} className={`gold-button ${className}`} onClick={onClick}>{children}<ArrowRight size={14} /></button>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [modalOpen]);

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const openModal = () => { setSubmitted(false); setModalOpen(true); };
  const closeModal = () => setModalOpen(false);

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <button className="brand-button" onClick={() => goTo('inicio')} aria-label="Voltar ao início"><Brand /></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
            {[['Home', 'inicio'], ['Escritório', 'escritorio'], ['Áreas de Atuação', 'atuacao'], ['Advogados', 'advogados'], ['Blog', 'depoimentos'], ['Contato', 'contato']].map(([label, id], index) => (
              <button key={id} className={`nav-link ${index === 0 ? 'active' : ''}`} onClick={() => goTo(id)}>{label}</button>
            ))}
          </nav>
          <GoldButton className="header-button pulse" onClick={openModal}>Agendar consulta</GoldButton>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <div className="container hero-content">
            <div className="eyebrow">Excelência jurídica, resultados reais</div>
            <h1>Soluções Jurídicas<br />com Estratégia e<br />Compromisso</h1>
            <p>Atuamos com ética, dedicação e excelência para proteger seus direitos e impulsionar seus resultados.</p>
            <GoldButton className="hero-button" onClick={openModal}>Falar com um especialista</GoldButton>
            <div className="hero-contacts">
              <a href={`tel:+551134567890`}><span>Telefone</span>{phoneDisplay}</a>
              <a href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={15} /><span>WhatsApp</span>{whatsappDisplay}</a>
            </div>
          </div>
          <div className="hero-scroll"><span />Role para explorar</div>
        </section>

        <section className="dark-section practice-section" id="atuacao">
          <div className="container">
            <div className="section-heading"><div className="eyebrow">Áreas de atuação</div><h2>Soluções Jurídicas Abrangentes</h2><div className="gold-rule" /></div>
            <div className="practice-grid">
              {practiceAreas.map(({ title, description, icon: Icon }) => <article className="practice-card" key={title}><Icon className="practice-icon" size={42} strokeWidth={1.3} /><h3>{title}</h3><p>{description}</p><button className="text-link" onClick={openModal}>Saiba mais <ArrowRight size={13} /></button></article>)}
            </div>
          </div>
        </section>

        <section className="about-section" id="escritorio">
          <div className="container about-grid"><div className="about-image"><img src="https://images.pexels.com/photos/6077091/pexels-photo-6077091.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Estúdio jurídico com livros de direito e estátua da Justiça" /></div><div className="about-copy"><div className="eyebrow">O escritório</div><h2>Experiência que<br />faz a diferença.</h2><p>Somos um escritório orientado por relações de confiança, atuação estratégica e resultados consistentes. Cada caso recebe uma visão cuidadosa, próxima e personalizada.</p><button className="text-link" onClick={() => goTo('contato')}>Conheça nossa história <ArrowRight size={14} /></button></div></div>
        </section>

        <section className="team-section dark-section" id="advogados"><div className="container team-inner"><div className="team-copy"><div className="eyebrow">Nosso time</div><h2>Advocacia feita<br />por pessoas.</h2><p>Profissionais preparados para ouvir, orientar e defender o que importa para você.</p><button className="text-link" onClick={() => goTo('contato')}>Fale com nossa equipe <ArrowRight size={14} /></button></div><div className="team-stat"><ShieldCheck size={36} /><strong>25+</strong><span>anos de atuação<br />e confiança</span></div><div className="team-stat"><Check size={36} /><strong>98%</strong><span>de clientes<br />satisfeitos</span></div></div></section>

        <section className="testimonials-section" id="depoimentos"><div className="container"><div className="section-heading dark-heading"><div className="eyebrow">Depoimentos</div><h2>O que Nossos Clientes Dizem</h2><div className="gold-rule" /></div><div className="testimonials-grid">{testimonials.map((testimonial) => <article className="testimonial-card" key={testimonial.name}><div className="stars">★★★★★</div><p>“{testimonial.quote}”</p><div className="client"><img src={testimonial.image} alt={testimonial.name} /><div><strong>{testimonial.name}</strong><span>{testimonial.role}</span></div></div></article>)}</div></div></section>
      </main>

      <footer className="site-footer" id="contato"><div className="container footer-grid"><div className="footer-intro"><Brand /><p>Excelência jurídica combinada com atendimento personalizado para oferecer as melhores soluções para seus desafios legais.</p><div className="socials"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a><a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok"><TikTok size={16} /></a><a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={16} /></a><a href="mailto:contato@martinseoliveira.com.br" aria-label="E-mail"><Mail size={16} /></a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={16} /></a><a href="#contato" aria-label="LinkedIn"><Linkedin size={16} /></a></div></div><div className="contact-column"><h3>Contato</h3><a href="tel:+551134567890"><span className="contact-icon">☎</span>{phoneDisplay}</a><a href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={15} />{whatsappDisplay}</a><a href="mailto:contato@martinseoliveira.com.br"><Mail size={15} />contato@martinseoliveira.com.br</a><a href="#contato"><MapPin size={15} />Av. Paulista, 1000 - 15º andar<br /><span>Bela Vista, São Paulo - SP<br />CEP 01310-100</span></a></div><div className="map-column"><h3>Onde estamos</h3><div className="map-placeholder"><div className="map-grid" /><MapPin size={27} /><strong>Martins &amp; Oliveira</strong><span>Av. Paulista, São Paulo</span></div></div></div><div className="footer-bottom"><div className="container footer-bottom-inner"><span>© 2024 Martins &amp; Oliveira Advogados Associados. Todos os direitos reservados.</span><div><a href="#privacidade">Política de Privacidade</a><i /> <a href="#termos">Termos de Uso</a></div><button onClick={() => goTo('inicio')} aria-label="Voltar ao início"><ArrowUp size={15} /></button></div></div></footer>

      <a href={whatsappLink} target="_blank" rel="noreferrer" className="whatsapp-float" aria-label="Falar no WhatsApp"><MessageCircle size={28} /><span /></a>

      {modalOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}><div className="consult-modal"><button className="modal-close" onClick={closeModal} aria-label="Fechar"><X size={19} /></button>{submitted ? <div className="success-message"><div className="success-icon"><Check size={34} /></div><div className="eyebrow">Agendamento solicitado</div><h2>Sua solicitação foi recebida!</h2><p>Entraremos em contato em breve para confirmar sua consulta.</p><GoldButton onClick={closeModal}>Fechar</GoldButton></div> : <div><div className="eyebrow">Atendimento personalizado</div><h2>Agende sua consulta.</h2><p>Preencha os dados abaixo e nossa equipe entrará em contato para confirmar.</p><form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}><label>Nome completo *<input required name="name" placeholder="Seu nome" /></label><div className="form-row two-cols"><label>E-mail *<input required type="email" name="email" placeholder="seu@email.com" /></label><label>Telefone / WhatsApp *<input required name="phone" placeholder="(00) 00000-0000" /></label></div><label>Área de interesse *<select required name="area" defaultValue=""><option value="" disabled>Selecione uma área</option>{practiceAreas.map((area) => <option key={area.title}>{area.title.replace('Direito ', '')}</option>)}</select></label><div className="form-row two-cols"><label>Data desejada *<div className="input-icon"><CalendarDays size={14} /><input required type="date" name="date" min={new Date().toISOString().split('T')[0]} /></div></label><label>Horário preferido *<div className="input-icon"><Clock3 size={14} /><select required name="time" defaultValue=""><option value="" disabled>Escolha um horário</option><option>09:00</option><option>10:00</option><option>11:00</option><option>14:00</option><option>15:00</option><option>16:00</option></select></div></label></div><label>Mensagem<textarea name="message" placeholder="Breve descrição do caso (opcional)" rows={3} /></label><div className="form-actions"><button type="button" className="cancel-button" onClick={closeModal}>Cancelar</button><GoldButton type="submit">Confirmar agendamento</GoldButton></div></form></div>}</div></div>}
    </div>
  );
}

export default App;
