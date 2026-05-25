'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './page.module.css';

const CLASSES = ['Cra','Ecaflip','Eniripsa','Enutrof','Feca','Iop','Osamodas','Pandawa','Roublard','Sacrieur','Sadida','Xelor'];

const FEATURES = [
  { title: 'Servidor 1.29 Original', desc: 'Experiencia fiel al juego clásico con mecánicas originales, mazmorras completas y todos los items de la era.' },
  { title: 'Multijugador Real', desc: 'Crea grupos, únete a alianzas y conquista las mazmorras más difíciles junto a otros aventureros hispanos.' },
  { title: 'Economía Activa', desc: 'Mercado de jugadores, sistema de crafteo completo y drops personalizados para una economía equilibrada.' },
  { title: 'Eventos Periódicos', desc: 'Torneos, quests especiales y eventos de temporada exclusivos organizados por el equipo de staff.' },
  { title: 'Sin Pay-to-Win', desc: 'Todo lo que necesitas se consigue jugando. El poder está en tu habilidad, no en tu billetera.' },
  { title: 'Soporte Activo', desc: 'Equipo dedicado, actualizaciones constantes y comunidad hispana siempre disponible para ayudarte.' },
];

const FEATURE_ICONS = [
  <svg key="0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 17.25v.75A2.25 2.25 0 0 1 19.5 20.25H4.5A2.25 2.25 0 0 1 2.25 18v-.75m19.5 0A2.25 2.25 0 0 0 19.5 15H4.5a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.75M6.75 7.5h10.5m-10.5 3h6" /></svg>,
  <svg key="1" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" /></svg>,
  <svg key="2" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>,
  <svg key="3" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" /></svg>,
  <svg key="4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>,
  <svg key="5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" /></svg>,
];

const STEPS = [
  { num: '01', title: 'Descarga el cliente', desc: 'Descarga el cliente oficial de Dofus versión 1.29 desde nuestro enlace verificado y sin modificaciones.' },
  { num: '02', title: 'Crea tu cuenta', desc: 'Regístrate gratis en esta página en segundos. No necesitas tarjeta de crédito ni verificación de email.' },
  { num: '03', title: 'Configura el servidor', desc: 'Abre el cliente, ve a configuración y cambia la IP del servidor a la que te indicamos. Es muy sencillo.' },
  { num: '04', title: '¡A jugar!', desc: 'Inicia sesión con tu cuenta recién creada y comienza tu aventura en el Mundo de los Doce.' },
];

const GALLERY = [
  '/images/dofus_0.jpg',
  '/images/img2.jpg',
  '/images/DOFUS1-85-1692569883.jpg',
  '/images/video-game-dofus-wallpaper-preview.jpg',
  '/images/72ddf9fcb37ccd34746dac3656c73609.jpg',
  '/images/img-monocompte.jpg',
];

type FormState = 'idle' | 'loading' | 'success';
interface FormErrors { username?: string; password?: string; confirm?: string; server?: string; }

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [formState, setFormState] = useState<FormState>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const [createdUsername, setCreatedUsername] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const openModal = () => {
    setModalOpen(true);
    setFormState('idle');
    setErrors({});
    setUsername('');
    setPassword('');
    setConfirm('');
  };
  const closeModal = () => setModalOpen(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add(styles.visible); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(`.${styles.reveal}`).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!username.trim()) errs.username = 'El nombre de usuario es requerido';
    else if (username.trim().length < 3) errs.username = 'Mínimo 3 caracteres';
    else if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) errs.username = 'Solo letras, números y guion bajo';
    if (!password) errs.password = 'La contraseña es requerida';
    else if (password.length < 6) errs.password = 'Mínimo 6 caracteres';
    if (password !== confirm) errs.confirm = 'Las contraseñas no coinciden';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setFormState('loading');
    setErrors({});
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) { setErrors({ server: data.message || 'Error al crear la cuenta' }); setFormState('idle'); return; }
      setCreatedUsername(username.trim());
      setFormState('success');
    } catch {
      setErrors({ server: 'Error de conexión. Intenta nuevamente.' });
      setFormState('idle');
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav className={styles.nav}>
        <div className={styles.navLogo}>
          <Image src="/images/Logo Saint_V1.png" alt="Saint" width={120} height={44} style={{ height: 44, width: 'auto' }} />
        </div>
        <ul className={styles.navLinks}>
          <li><a href="#features">Servidor</a></li>
          <li><a href="#clases">Clases</a></li>
          <li><a href="#como-jugar">Cómo jugar</a></li>
          <li><a href="#galeria">Galería</a></li>
        </ul>
        <button className={styles.navCta} onClick={openModal}>Crear cuenta</button>
      </nav>

      {/* Hero */}
      <section className={styles.hero} id="hero">
        <div className={styles.heroOverlay} />
        <div className={`${styles.heroGlow} ${styles.glowTop}`} />
        <div className={`${styles.heroGlow} ${styles.glowBot}`} />
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span className={styles.badgeDot} />
            Servidor Online
          </div>
          <Image
            className={styles.heroLogoImg}
            src="/images/Logo Saint_V1.png"
            alt="Saint – Dofus 1.29"
            width={480}
            height={200}
            priority
          />
          <p className={styles.heroSubtitle}>
            El servidor privado de <span>Dofus 1.29</span> para la comunidad hispana.
            Revive la aventura clásica con <span>mecánicas originales</span> y una comunidad activa.
          </p>
          <div className={styles.heroActions}>
            <button className={styles.btnPrimary} onClick={openModal}>Crear cuenta gratis</button>
            <a className={styles.btnSecondary} href="#como-jugar">¿Cómo jugar?</a>
          </div>
        </div>
        <div className={styles.statsBar}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>1.29</span>
            <span className={styles.statLabel}>Versión</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>100+</span>
            <span className={styles.statLabel}>Jugadores</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>24/7</span>
            <span className={styles.statLabel}>Online</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>Free</span>
            <span className={styles.statLabel}>Para todos</span>
          </div>
        </div>
      </section>

      {/* Characters Banner */}
      <div className={styles.charsBanner}>
        <Image
          src="/images/ChatGPT Image May 23, 2026, 06_16_34 AM.png"
          alt="Clases de Dofus"
          width={1920}
          height={420}
          style={{ width: '100%', height: '420px', objectFit: 'cover', objectPosition: 'center 20%' }}
        />
      </div>

      {/* Features */}
      <section className={styles.featuresSection} id="features">
        <div className={styles.container}>
          <span className={`${styles.sectionTag} ${styles.reveal}`}>Por qué elegirnos</span>
          <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Todo lo que un servidor<br />clásico necesita</h2>
          <p className={`${styles.sectionDesc} ${styles.reveal}`}>
            Construido para los nostálgicos de Dofus. Sin compromisos, sin pay-to-win, solo pura aventura 1.29.
          </p>
          <div className={styles.featuresGrid}>
            {FEATURES.map((f, i) => (
              <div key={i} className={`${styles.featureCard} ${styles.reveal}`}>
                <div className={styles.featureIcon} style={{ color: 'var(--color-primary-light)' }}>
                  {FEATURE_ICONS[i]}
                </div>
                <div className={styles.featureTitle}>{f.title}</div>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Classes */}
      <section className={styles.classesSection} id="clases">
        <div className={styles.classesInner}>
          <Image
            className={styles.classesBg}
            src="/images/video-game-dofus-wallpaper-preview.jpg"
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
          />
          <div className={styles.classesOverlay} />
          <div className={styles.classesContent}>
            <span className={`${styles.sectionTag} ${styles.reveal}`}>Elige tu camino</span>
            <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>12 Clases<br />para dominar</h2>
            <p className={`${styles.sectionDesc} ${styles.reveal}`}>
              Cada clase tiene su propio estilo de juego, hechizos únicos y rol en el grupo. ¿Cuál serás tú?
            </p>
            <div className={`${styles.classesList} ${styles.reveal}`}>
              {CLASSES.map((c) => (
                <span key={c} className={styles.classTag}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className={styles.stepsSection} id="como-jugar">
        <div className={styles.container}>
          <span className={`${styles.sectionTag} ${styles.reveal}`}>Empieza ahora</span>
          <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>Comienza a jugar<br />en 4 pasos</h2>
          <div className={styles.stepsLayout}>
            <div className={styles.stepsGrid}>
              {STEPS.map((s) => (
                <div key={s.num} className={`${styles.step} ${styles.reveal}`}>
                  <span className={styles.stepNumber}>{s.num}</span>
                  <span className={styles.stepTitle}>{s.title}</span>
                  <p className={styles.stepDesc}>{s.desc}</p>
                </div>
              ))}
            </div>
            <div className={styles.stepsArt}>
              <Image src="/images/dofus2.0.png" alt="Personaje Dofus" width={340} height={500} />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallerySection} id="galeria">
        <div className={styles.container}>
          <span className={`${styles.sectionTag} ${styles.reveal}`}>Galería</span>
          <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>El mundo te espera</h2>
          <div className={styles.galleryGrid}>
            {GALLERY.map((src, i) => (
              <div key={i} className={`${styles.galleryItem} ${styles.reveal}`}>
                <Image
                  src={src}
                  alt={`Dofus screenshot ${i + 1}`}
                  width={400}
                  height={200}
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Register CTA */}
      <section className={styles.registerSection} id="registro">
        <div className={styles.registerLayout}>
          <div className={styles.registerCard}>
            <span className={styles.sectionTag}>Únete ahora</span>
            <h2 className={styles.registerTitle}>Crea tu cuenta<br />y comienza hoy</h2>
            <p className={styles.registerDesc}>
              Gratis, sin tarjeta de crédito, sin complicaciones. Solo tú y la aventura de Dofus 1.29.
            </p>
            <button className={styles.btnRegister} onClick={openModal}>Crear cuenta gratis</button>
            <p className={styles.registerNote}>
              Al registrarte aceptas las normas del servidor. Prohibido el uso de bots y exploits.
            </p>
          </div>
          <div className={styles.registerArt}>
            <Image
              src="/images/ChatGPT Image May 23, 2026, 06_16_44 AM.png"
              alt="Personaje"
              fill
              sizes="260px"
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Saint — Servidor Privado Dofus 1.29. No afiliado a Ankama Games.</p>
      </footer>

      {/* Registration Modal */}
      <div
        className={`${styles.modalOverlay} ${modalOpen ? styles.open : ''}`}
        onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
      >
        <div className={styles.modal}>
          <button className={styles.modalClose} onClick={closeModal} aria-label="Cerrar">
            <svg width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>

          {formState === 'success' ? (
            <div className={styles.formSuccess}>
              <div className={styles.successIcon}>
                <svg fill="none" stroke="#22c55e" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <div className={styles.successTitle}>¡Cuenta creada!</div>
              <p className={styles.successText}>
                Bienvenido, <strong style={{ color: 'var(--color-primary-light)' }}>{createdUsername}</strong>.<br />
                Ya puedes iniciar sesión en el servidor con tus credenciales.
              </p>
              <button className={styles.btnSubmit} onClick={closeModal}>Cerrar</button>
            </div>
          ) : (
            <>
              <div className={styles.modalTitle}>CREAR CUENTA</div>
              <p className={styles.modalSubtitle}>Regístrate gratis y comienza a jugar en minutos</p>
              <form onSubmit={handleSubmit} noValidate>
                <div className={styles.formGroup}>
                  <label htmlFor="reg-username">Usuario</label>
                  <input
                    id="reg-username"
                    type="text"
                    placeholder="Tu nombre de aventurero"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                  />
                  {errors.username && <span className={styles.formError}>{errors.username}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="reg-password">Contraseña</label>
                  <input
                    id="reg-password"
                    type="password"
                    placeholder="Mínimo 6 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                  />
                  {errors.password && <span className={styles.formError}>{errors.password}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="reg-confirm">Confirmar contraseña</label>
                  <input
                    id="reg-confirm"
                    type="password"
                    placeholder="Repite tu contraseña"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    autoComplete="new-password"
                  />
                  {errors.confirm && <span className={styles.formError}>{errors.confirm}</span>}
                </div>
                {errors.server && (
                  <p className={styles.formError} style={{ marginBottom: 12 }}>{errors.server}</p>
                )}
                <button className={styles.btnSubmit} type="submit" disabled={formState === 'loading'}>
                  {formState === 'loading' ? 'Creando cuenta…' : 'Crear cuenta'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}
