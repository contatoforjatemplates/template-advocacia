import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUp,
  BriefcaseBusiness,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Facebook,
  Gavel,
  Gem,
  Home,
  Instagram,
  Landmark,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Scale,
  Users,
  X,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

type IconComponent = typeof Scale;

type PracticeArea = {
  title: string;
  description: string;
  icon: IconComponent;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
};

const WHATSAPP_NUMBER = '55119XXXXXXXX';
const WHATSAPP_DISPLAY = '(11) 9XXXX-XXXX';
const INSTAGRAM_URL = 'https://www.instagram.com/forjatemplates?igsh=MTJid3h3NzRoc2ZsNQ==';
const TIKTOK_URL = 'https://www.tiktok.com/@forja-templates?_r=1&_t=ZS-98pL7sNYxoV';
const EMAIL = 'contato.forjatemplates@gmail.com';

const practiceAreas: PracticeArea[] = [
  { title: 'Direito Civil', description: 'Soluções eficazes para questões do dia a dia.', icon: Gavel },
  { title: 'Direito Trabalhista', description: 'Defesa dos direitos de empregadores e empregados.', icon: Users },
  { title: 'Direito Empresarial', description: 'Assessoria jurídica completa para sua empresa.', icon: BriefcaseBusiness },
  { title: 'Direito Tributário', description: 'Planejamento e defesa em questões tributárias.', icon: Scale },
  { title: 'Direito Imobiliário', description: 'Segurança jurídica para negócios imobiliários.', icon: Home },
  { title: 'Direito de Família', description: 'Resolução humanizada para questões familiares.', icon: Users },
];

const testimonials: Testimonial[] = [
  {
    quote: 'Profissionais excepcionais! Resolveram meu caso com rapidez e eficiência. Atendimento humanizado e resultado acima das expectativas.',
    name: 'Carla Mendes',
    role: 'Empresária',
    image: 'https://images.pexels.com/photos/27086922/pexels-photo-27086922.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    quote: 'Equipe altamente qualificada e comprometida. Me senti seguro durante todo o processo. Recomendo a todos!',
    name: 'Roberto Santos',
    role: 'Diretor Comercial',
    image: 'https://images.pexels.com/photos/8937548/pexels-photo-8937548.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    quote: 'Excelência em atendimento e profundo conhecimento jurídico. Parceria que faz toda a diferença nos negócios.',
    name: 'Juliana Costa',
    role: 'CEO',
    image: 'https://images.pexels.com/photos/8730375/pexels-photo-8730375.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

const timeSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'];

function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const todayISO = new Date().toISOString().split('T')[0];

type AppointmentForm = {
  name: string;
  email: string;
  phone: string;
  area: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
};

const emptyForm: AppointmentForm = {
  name: '',
  email: '',
  phone: '',
  area: '',
  preferred_date: '',
  preferred_time: '',
  message: '',
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<AppointmentForm>(emptyForm);
  const [formError, setFormError] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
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

  const openModal = (): void => {
    setFormError('');
    setSubmitState('idle');
    setModalOpen(true);
  };

  const closeModal = (): void => {
    setModalOpen(false);
    setForm(emptyForm);
    setFormError('');
    setSubmitState('idle');
  };

  const updateField = (key: keyof AppointmentForm, value: string): void => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.area || !form.preferred_date || !form.preferred_time) {
      setFormError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setFormError('');
    setSubmitState('loading');

    try {
      const { error } = await supabase.from('appointments').insert({
        name: form.name,
        email: form.email,
        phone: form.phone,
        area: form.area,
        preferred_date: form.preferred_date,
        preferred_time: form.preferred_time,
        message: form.message || null,
      });

      if (error) throw error;

      // Send notification email via edge function
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/notify-appointment`;
      fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}` },
        body: JSON.stringify(form),
      }).catch(() => {});

      setSubmitState('success');
      setForm(emptyForm);
    } catch {
      setSubmitState('error');
      setFormError('Não foi possível enviar agora. Tente novamente em instantes.');
    }
  };

  const navigate = (id: string): void => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá, gostaria de agendar uma consulta.')}`;

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <button className="brand" onClick={() => navigate('inicio')} aria-label="Voltar ao início">
            <Landmark size={31} strokeWidth={1.25} />
            <span className="brand-copy">
              <strong>Martins &amp; Oliveira</strong>
              <small>Advogados Associados</small>
            </span>
          </button>

          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
            <button className="nav-link active" onClick={() => navigate('inicio')}>Home</button>
            <button className="nav-link" onClick={() => navigate('escritorio')}>Escritório</button>
            <button className="nav-link" onClick={() => navigate('atuacao')}>Áreas de Atuação</button>
            <button className="nav-link" onClick={() => navigate('advogados')}>Advogados</button>
            <button className="nav-link" onClick={() => navigate('depoimentos')}>Blog</button>
            <button className="nav-link" onClick={() => navigate('contato')}>Contato</button>
          </nav>

          <button className="gold-button header-button pulse" onClick={openModal}>
            Agendar consulta <ArrowRight size={14} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-overlay" />
          <div className="container hero-content">
            <div className="eyebrow">Excelência jurídica, resultados reais</div>
            <h1>Soluções Jurídicas<br />com Estratégia e<br />Compromisso</h1>
            <p>Atuamos com ética, dedicação e excelência para proteger seus direitos e impulsionar seus resultados.</p>
            <button className="gold-button hero-button" onClick={openModal}>Falar com um especialista <ArrowRight size={15} /></button>
          </div>
          <div className="hero-scroll"><span /> Role para explorar</div>
        </section>

        <section className="dark-section practice-section" id="atuacao">
          <div className="container">
            <Reveal className="section-heading">
              <div className="eyebrow">Áreas de atuação</div>
              <h2>Soluções Jurídicas Abrangentes</h2>
              <div className="gold-rule" />
            </Reveal>
            <div className="practice-grid">
              {practiceAreas.map(({ title, description, icon: Icon }, i) => (
                <Reveal key={title} delay={i * 80}>
                  <article className="practice-card">
                    <Icon className="practice-icon" size={42} strokeWidth={1.3} />
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <button onClick={openModal}>Saiba mais <ArrowRight size={13} /></button>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="escritorio">
          <div className="container about-grid">
            <Reveal className="about-image">
              <img src="https://images.pexels.com/photos/6077091/pexels-photo-6077091.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Estúdio jurídico com livros de direito e estátua da Justiça" />
            </Reveal>
            <Reveal className="about-copy" delay={150}>
              <div className="eyebrow">O escritório</div>
              <h2>Experiência que<br />faz a diferença.</h2>
              <p>Somos um escritório orientado por relações de confiança, atuação estratégica e resultados consistentes. Cada caso recebe uma visão cuidadosa, próxima e personalizada.</p>
              <button className="text-link" onClick={() => navigate('contato')}>Conheça nossa história <ArrowRight size={14} /></button>
            </Reveal>
          </div>
        </section>

        <section className="team-section dark-section" id="advogados">
          <div className="container team-inner">
            <Reveal className="team-copy">
              <div className="eyebrow">Nosso time</div>
              <h2>Advocacia feita<br />por pessoas.</h2>
              <p>Profissionais preparados para ouvir, orientar e defender o que importa para você.</p>
              <button className="text-link" onClick={() => navigate('contato')}>Fale com nossa equipe <ArrowRight size={14} /></button>
            </Reveal>
            <Reveal className="team-stat" delay={120}>
              <Gem size={36} strokeWidth={1.2} /><strong>25+</strong><span>anos de atuação<br />e confiança</span>
            </Reveal>
            <Reveal className="team-stat" delay={200}>
              <Check size={36} strokeWidth={1.2} /><strong>98%</strong><span>de clientes<br />satisfeitos</span>
            </Reveal>
          </div>
        </section>

        <section className="testimonials-section" id="depoimentos">
          <div className="container">
            <Reveal className="section-heading dark-heading">
              <div className="eyebrow">Depoimentos</div>
              <h2>O que Nossos Clientes Dizem</h2>
              <div className="gold-rule" />
            </Reveal>
            <div className="testimonials-grid">
              {testimonials.map(({ quote, name, role, image }, i) => (
                <Reveal key={name} delay={i * 100}>
                  <article className="testimonial-card">
                    <div className="stars" aria-label="5 estrelas">★★★★★</div>
                    <p>&ldquo;{quote}&rdquo;</p>
                    <div className="client">
                      <img src={image} alt={name} />
                      <div><strong>{name}</strong><span>{role}</span></div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contato">
        <div className="container footer-grid">
          <Reveal className="footer-intro">
            <div className="brand footer-brand"><Landmark size={31} strokeWidth={1.25} /><span className="brand-copy"><strong>Martins &amp; Oliveira</strong><small>Advogados Associados</small></span></div>
            <p>Excelência jurídica combinada com atendimento personalizado para oferecer as melhores soluções para seus desafios legais.</p>
            <div className="socials">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={16} /></a>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="tiktok-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.14v14.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V10.6a6.01 6.01 0 0 0-1-.06A6 6 0 0 0 5.39 20.5a6 6 0 0 0 10.49-4V9.66a7.94 7.94 0 0 0 4.68 1.5V8.02a4.85 4.85 0 0 1-1-.06v-1.3l.03.03z"/></svg>
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={16} /></a>
              <a href={`mailto:${EMAIL}`} aria-label="E-mail"><Mail size={16} /></a>
              <a href="#facebook" aria-label="Facebook"><Facebook size={16} /></a>
              <a href="#linkedin" aria-label="LinkedIn"><Linkedin size={16} /></a>
            </div>
          </Reveal>

          <Reveal className="contact-column" delay={100}>
            <h3>Contato</h3>
            <a href={`tel:+551134567890`}><Phone size={15} />(11) 3456-7890</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} />{WHATSAPP_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}><Mail size={15} />{EMAIL}</a>
            <a href="#endereco"><MapPin size={15} />Av. Paulista, 1000 - 15º andar<br /><span>Bela Vista, São Paulo - SP<br />CEP 01310-100</span></a>
          </Reveal>

          <Reveal className="map-column" delay={200}>
            <h3>Onde estamos</h3>
            <div className="map-placeholder">
              <div className="map-grid" />
              <MapPin size={27} />
              <strong>Martins &amp; Oliveira</strong>
              <span>Av. Paulista, São Paulo</span>
            </div>
          </Reveal>
        </div>
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <span>© 2024 Martins &amp; Oliveira Advogados Associados. Todos os direitos reservados.</span>
            <div><a href="#privacidade">Política de Privacidade</a><i /> <a href="#termos">Termos de Uso</a></div>
            <button onClick={() => scrollToSection('inicio')} aria-label="Voltar ao início"><ArrowUp size={15} /></button>
          </div>
        </div>
      </footer>

      <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Falar no WhatsApp">
        <MessageCircle size={26} />
        <span className="whatsapp-badge" />
      </a>

      {modalOpen && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="consult-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Fechar"><X size={19} /></button>

            {submitState === 'success' ? (
              <div className="success-message">
                <div className="success-icon"><Check size={34} /></div>
                <div className="eyebrow">Agendamento solicitado</div>
                <h2>Sua solicitação foi recebida!</h2>
                <p>Entraremos em contato em breve para confirmar sua consulta.</p>
                <button className="gold-button" onClick={closeModal}>Fechar</button>
              </div>
            ) : (
              <>
                <div className="eyebrow">Atendimento personalizado</div>
                <h2>Agende sua consulta.</h2>
                <p>Preencha os dados abaixo e nossa equipe entrará em contato para confirmar.</p>

                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <label>Nome completo *
                      <input required name="name" placeholder="Seu nome" value={form.name} onChange={(e) => updateField('name', e.target.value)} />
                    </label>
                  </div>
                  <div className="form-row two-cols">
                    <label>E-mail *
                      <input required type="email" name="email" placeholder="seu@email.com" value={form.email} onChange={(e) => updateField('email', e.target.value)} />
                    </label>
                    <label>Telefone / WhatsApp *
                      <input required name="phone" placeholder="(00) 00000-0000" value={form.phone} onChange={(e) => updateField('phone', e.target.value)} />
                    </label>
                  </div>
                  <div className="form-row">
                    <label>Área de interesse *
                      <select required name="area" value={form.area} onChange={(e) => updateField('area', e.target.value)}>
                        <option value="" disabled>Selecione uma área</option>
                        <option value="Civil">Direito Civil</option>
                        <option value="Trabalhista">Direito Trabalhista</option>
                        <option value="Empresarial">Direito Empresarial</option>
                        <option value="Tributário">Direito Tributário</option>
                        <option value="Imobiliário">Direito Imobiliário</option>
                        <option value="Família">Direito de Família</option>
                      </select>
                    </label>
                  </div>
                  <div className="form-row two-cols">
                    <label>Data desejada *
                      <div className="input-icon"><Calendar size={14} /><input required type="date" name="preferred_date" min={todayISO} value={form.preferred_date} onChange={(e) => updateField('preferred_date', e.target.value)} /></div>
                    </label>
                    <label>Horário preferido *
                      <div className="input-icon"><Clock size={14} />
                        <select required name="preferred_time" value={form.preferred_time} onChange={(e) => updateField('preferred_time', e.target.value)}>
                          <option value="" disabled>Escolha um horário</option>
                          {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </label>
                  </div>
                  <div className="form-row">
                    <label>Mensagem
                      <textarea name="message" placeholder="Breve descrição do caso (opcional)" rows={3} value={form.message} onChange={(e) => updateField('message', e.target.value)} />
                    </label>
                  </div>

                  {formError && <p className="form-error">{formError}</p>}
                  {submitState === 'error' && <p className="form-error">Erro ao enviar. Tente novamente ou nos chame no WhatsApp.</p>}

                  <div className="form-actions">
                    <button type="button" className="cancel-button" onClick={closeModal}>Cancelar</button>
                    <button className="gold-button" type="submit" disabled={submitState === 'loading'}>
                      {submitState === 'loading' ? (<><Loader2 size={14} className="spin" /> Enviando...</>) : (<>Confirmar agendamento <ArrowRight size={14} /></>)}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
