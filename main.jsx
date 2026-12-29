import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router'
import '@fontsource-variable/manrope'
import './style.css'
import appliances from './appliances.png'

const phone = '56931808595'
const navigation = { '/': 'Inicio', '/servicios': 'Servicios', '/nosotros': 'Nosotros', '/contacto': 'Contacto' }
const services = [
  ['refrigeradores', 'Refrigeradores', 'Mi refrigerador no enfría', 'Si los alimentos no se mantienen fríos, hay exceso de hielo o aparece agua bajo el equipo, podemos revisar la falla en casa.'],
  ['lavadoras', 'Lavadoras', 'Mi lavadora no centrifuga', 'Revisamos lavadoras automáticas y semiautomáticas que no llenan, no desaguan o se detienen antes de terminar el ciclo.'],
  ['televisores', 'Televisores', 'Mi televisor no da imagen', '¿Hay sonido pero la pantalla se queda negra? También revisamos problemas de encendido, imagen y audio.'],
  ['estufas', 'Estufas', 'Mi estufa no calienta', 'Si tu estufa no enciende o se apaga sola, indícanos el tipo de estufa y el modelo para confirmar la atención.'],
  ['secadoras', 'Secadoras', 'La ropa sale húmeda', 'Revisamos equipos que no giran, no generan calor o necesitan varios ciclos para secar la ropa.'],
  ['hornos', 'Hornos eléctricos', 'Mi horno calienta de forma desigual', 'Si el horno no alcanza la temperatura indicada o solo calienta por un lado, solicita una revisión.'],
]

const icons = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  phone: 'M4 3h4l2 5-3 2a15 15 0 0 0 7 7l2-3 5 2v4q0 2-3 1C10 20 4 14 3 6Q2.5 3 4 3Z',
  shield: 'M12 2q4 3 9 3c0 10-3 14-9 17C6 19 3 15 3 5q5 0 9-3Zm-4 10 3 3 5-6',
  home: 'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l4 2',
  whatsapp: 'M21.6 11.8a9.6 9.6 0 0 1-14.2 8.5L2 22l1.5-5.4a9.6 9.6 0 1 1 18.1-4.8Z',
  refrigeradores: 'M6 2h12q1 0 1 2v17H5V4q0-2 1-2Zm-1 8h14M8 6v2m0 5v3M7 21v1m10-1v1',
  lavadoras: 'M4 2h16v20H4zM4 7h16M7 4.5h2m7 0h1M17 14a5 5 0 1 1-10 0 5 5 0 1 1 10 0Zm-10 0c4-3 6 3 10 0',
  televisores: 'M2 4h20v14H2zM12 18v3m-5 0h10M6 10l2-2m-1 6 6-6',
  estufas: 'M3 6h18v14H3zM6 20v2m12-2v2M3 10h18M7 13v4m5-4v4m5-4v4M7 3v.5m5-.5v.5m5-.5v.5',
  secadoras: 'M4 2h16v20H4zM4 7h16M7 4.5h2m7 0h1M17 14a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
  hornos: 'M2 5h20v14H2zM5 9h11v7H5zm14 0v1m0 4v1',
}

function Icon({ name }) {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={icons[name]} />
    {name === 'whatsapp' && <path stroke="none" fill="currentColor" d="M7 7q1-1 2-.6l1.6 3q.2.5-1 1.6 1 2.5 4 3.5l1.5-1.6 3 1.5q.3 2.8-3 3C11 17 6 12 6.4 8.6Z"/>}
  </svg>
}

function Brand() {
  return <Link to="/" className="brand" aria-label="CooldTech, inicio">
    <svg viewBox="0 0 48 48" width="45" aria-hidden="true">
      <g fill="currentColor">
        {[0,45,90,135,180,225,270].map(angle => <rect key={angle} x="20" width="8" height="8" rx="1" transform={`rotate(${angle} 24 24)`}/>)}
        <path fill="none" stroke="currentColor" strokeWidth="6" d="M8 32a18 18 0 1 1 8 8"/>
      </g>
      <path fill="var(--lime)" d="M4 39 19 24A10 10 0 0 1 31 11l-6 6 1 5 5 1 6-6a10 10 0 0 1-13 12L9 44a3.6 3.6 0 0 1-5-5"/>
    </svg>
    <span>Coold<b>Tech</b></span>
  </Link>
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
    <div className="wrap bar">
      <Brand />
      <nav className={open ? 'open' : ''}>
        {Object.entries(navigation).map(([path, label]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>
      <a className="call" href={`tel:+${phone}`} aria-label="Llamar a CooldTech"><Icon name="phone"/><span>+56 9 3180 8595</span></a>
      <button aria-label="Menú" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button>
    </div>
  </header>
}

function WhatsApp({ service }) {
  const message = `Hola, CooldTech. Quiero agendar una visita${service ? ` para consultar por ${service.toLowerCase()}` : ''}.`
  return <a className="cta" href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
    <Icon name="whatsapp"/>Agendar por WhatsApp
  </a>
}

function Home() {
  return <>
    <section className="hero">
      <div className="wrap stage">
        <div className="copy">
          <div className="eyebrow">Servicio técnico a domicilio</div>
          <h1>Tu hogar en<br/><em>buenas manos.</em></h1>
          <p>Reparación de electrodomésticos a domicilio con técnicos expertos, atención rápida y garantía.</p>
          <div className="actions">
            <WhatsApp/>
            <Link className="more" to="/servicios">Ver servicios <Icon name="arrow"/></Link>
          </div>
        </div>
        <div className="visual">
          <div className="orbit"/>
          <img src={appliances} alt="Refrigerador, lavadoras, televisor y horno eléctrico"/>
        </div>
      </div>
    </section>
    <Services preview/>
  </>
}

function Services({ preview = false }) {
  const Title = preview ? 'h2' : 'h1'
  return <section className="wrap services">
    <div className="eyebrow">Nuestros servicios</div>
    <div className="section-title">
      <Title>¿Qué necesitas reparar?</Title>
      {preview && <Link className="more" to="/servicios">Ver todos los servicios <Icon name="arrow"/></Link>}
    </div>
    <div className="cards">
      {services.slice(0, preview ? 4 : services.length).map(([id, label]) =>
        <Link key={id} to={`/servicios/${id}`} className="card">
          <Icon name={id}/><Icon name="arrow"/><strong>{label}</strong>
        </Link>)}
    </div>
  </section>
}

function Details() {
  const { id } = useParams()
  const service = services.find(item => item[0] === id)
  if (!service) return <Missing/>
  const [, label, example, description] = service
  return <section className="wrap page">
    <Link className="more" to="/servicios">← Todos los servicios</Link>
    <h1>Reparación de {label.toLowerCase()}</h1>
    <h2>“{example}”</h2>
    <p>{description}</p>
    <WhatsApp service={label}/>
  </section>
}

function About() {
  return <section className="wrap page">
    <div className="eyebrow">Nosotros</div>
    <h1>Somos CooldTech</h1>
    <p>Somos una pyme dedicada a la reparación de electrodomésticos. Vamos a tu domicilio para que no tengas que trasladar tus equipos al taller.</p>
    <ul>
      <li><Icon name="home"/>Servicio a domicilio</li>
      <li><Icon name="clock"/>Atención rápida</li>
      <li><Icon name="shield"/>Reparaciones con garantía y repuestos de calidad</li>
    </ul>
    <Link className="cta" to="/contacto">Contactar al equipo <Icon name="arrow"/></Link>
  </section>
}

function Contact() {
  return <section className="wrap page">
    <div className="eyebrow">Contacto</div>
    <h1>Agenda tu visita</h1>
    <p>Cuéntanos qué electrodoméstico necesitas reparar, qué falla presenta y en qué comuna estás. Así podremos confirmar la cobertura y coordinar la visita.</p>
    <WhatsApp/>
    <p>Llámanos al <a href={`tel:+${phone}`}>+56 9 3180 8595</a><br/>Instagram: <a href="https://www.instagram.com/cooldtech/">@Cooldtech</a></p>
  </section>
}

function Missing() {
  return <section className="wrap page"><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></section>
}

function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `CooldTech | ${pathname === '/' ? 'Reparación de electrodomésticos' : navigation[pathname] || 'Servicio técnico'}`
  }, [pathname])
  return <>
    <Header key={pathname}/>
    <main>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/servicios" element={<Services/>}/>
        <Route path="/servicios/:id" element={<Details/>}/>
        <Route path="/nosotros" element={<About/>}/>
        <Route path="/contacto" element={<Contact/>}/>
        <Route path="*" element={<Missing/>}/>
      </Routes>
    </main>
    <footer><div className="wrap bar"><Brand/><Link to="/contacto">Contacto</Link><a href="https://www.instagram.com/cooldtech/">Instagram ↗</a></div></footer>
  </>
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
