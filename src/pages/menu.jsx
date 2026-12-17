import "../components/MenuComparison.css";
import { useRef, useState } from 'react'
import { QrCode, PanelsTopLeft, ListChecks, Palette, ChevronLeft, ChevronRight } from 'lucide-react'
import menuImage from '../assets/menu.webp'
import menuImageTwo from '../assets/menu2.webp'
import menuShowcaseVideo from '../assets/video.webm'
import oestackIcon from '../assets/pilas-light.png'
import ServiceCard from '../components/service-card.jsx'
import WebsiteBenefits from '../components/website-benefits.jsx'
import Faq from '../components/faq.jsx'

const digitalMenuBenefits = [
  {
    title: 'Acceso mediante QR',
    description: 'Cada menú incluye un código QR para que tus clientes puedan escanearlo y consultar la carta desde su celular, sin descargar aplicaciones.',
    Icon: QrCode,
  },
  {
    title: 'Diseño adaptable',
    description: 'Tu carta se visualiza correctamente en celulares, tablets y computadoras, para que tus productos se puedan consultar desde cualquier dispositivo.',
    Icon: PanelsTopLeft,
  },
  {
    title: 'Información organizada',
    description: 'Presentá tus productos, precios y descripciones de manera clara para que tus clientes encuentren fácilmente lo que buscan.',
    Icon: ListChecks,
  },
  {
    title: 'Identidad propia',
    description: 'Una presentación visual alineada con tu marca, tus productos y el estilo de tu negocio.',
    Icon: Palette,
  },
]

const menuRubros = ['Restaurante', 'Cafetería', 'Bar', 'Parrilla']

const menuShowcases = [
  {
    id: 'basico',
    title: 'MENÚ BÁSICO',
    subtitle: 'Lo esencial, ágil y directo',
    demoUrl: 'https://demo-basic.oestack.com/cafe-demo',
    image: menuImage,
    alt: 'Vista previa de Menú básico en celular',
  },
  {
    id: 'premium',
    title: 'MENÚ PREMIUM',
    subtitle: 'Fotos, promos y cobro guiado',
    demoUrl: 'https://premium.oestack.com/aroma',
    image: menuImageTwo,
    alt: 'Vista previa de Menú Premium en celular',
  },
  {
    id: 'pro',
    title: 'MENÚ PRO',
    subtitle: 'Personalización total y multi-sucursal',
    demoUrl: 'https://menuqr.oestack.com/',
    image: menuImage,
    alt: 'Vista previa de Menú Pro en celular',
  },
]

const digitalMenuPlans = [
  {
    title: 'Menú básico',
    description: 'Todo lo esencial para presentar tu menú digital y recibir pedidos ordenados por WhatsApp.',
    monthlyPrice: '$16.000',
    annualPrice: '$150.000',
    annualSavings: '$42.000',
    includesTitle: 'Incluye:',
    includes: [
      'Panel administrativo autogestionable para editar productos, categorías y precios al instante.',
      'Menú digital adaptable a celulares, tablets y computadoras.',
      'Productos con imagen, nombre, descripción y precio.',
      'Carrito de compras con envío directo del pedido armado a WhatsApp.',
      'Selección básica de entrega (retiro en el local o envío a domicilio) y medio de pago (efectivo o transferencia).',
      'Código QR listo para descargar e imprimir.',
      'Diseño limpio, moderno y rápido de consultar.',
    ],
  },
  {
    title: 'Menú Premium',
    description: 'Una carta visual, personalizada y pensada para vender más y optimizar tu operación.',
    monthlyPrice: '$26.000',
    annualPrice: '$250.000',
    annualSavings: '$62.000',
    featured: true,
    includesTitle: 'Incluye todo lo del plan básico, más:',
    includes: [
      'Identidad visual personalizada (colores, logo y estilo alineados a tu negocio).',
      'Secciones de productos destacados, combos y promociones para aumentar el ticket promedio.',
      'Cobro guiado con datos de transferencia/alias copiables, cálculo de vuelto y notas por producto.',
      'Mayor flexibilidad en la organización y presentación del catálogo.',
      'Estadísticas básicas de productos más vistos y más pedidos.',
    ],
  },
  {
    title: 'Menú Pro',
    description: 'Herramientas avanzadas para escalar ventas, fidelizar clientes y gestionar múltiples puntos de venta.',
    monthlyPrice: '$46.000',
    annualPrice: '$390.000',
    annualSavings: '$162.000',
    badgeLabel: 'Más elegido',
    includesTitle: 'Incluye todo lo del Menú Premium, más:',
    includes: [
      'Gestión multi-sucursal con configuración independiente de horarios, catálogo y disponibilidad.',
      'Usuarios y permisos por local para delegar la administración de forma segura.',
      'Dominio propio personalizado (Ej: tunegocio.com.ar) y experiencia de marca blanca.',
      'Cupones de descuento y reglas promocionales automatizadas.',
      'Analítica completa y conexión con píxeles de seguimiento (Meta / Google) para campañas de marketing.',
      'Soporte prioritario y acompañamiento en la puesta en marcha.',
    ],
  },
]

const digitalMenuFaqQuestions = [
  {
    question: "¿El cliente debe descargar alguna aplicación para ver la carta?",
    description: "No. El menú funciona directo desde el navegador del celular. El cliente escanea el código QR y accede a la carta al instante, sin descargar aplicaciones ni crear cuentas.",
  },
  {
    question: "¿Puedo actualizar precios, productos o disponibilidad por mi cuenta?",
    description: "Sí. Todos los planes incluyen un panel administrativo autogestionable para editar precios, agregar o pausar productos, cambiar fotos y organizar categorías en tiempo real desde el celular o la computadora.",
  },
  {
    question: "¿El menú digital permite recibir pedidos para Delivery o Take Away?",
    description: "Sí. Desde cualquier plan tus clientes pueden armar su pedido en el carrito y enviarlo ordenado por WhatsApp eligiendo entre retiro en el local (Take Away) o envío a domicilio (Delivery), junto con el medio de pago.",
  },
  {
    question: "¿Podemos incluir fotos, descripciones detalladas y promociones?",
    description: "Sí. Podés cargar cada producto con su foto, nombre, descripción y precio, organizarlo por categorías y, desde Menú Premium, sumar secciones de productos destacados, combos y promociones.",
  },
  {
    question: "¿Qué sucede si hay mala conexión a internet o Wi-Fi en el establecimiento?",
    description: "El menú está optimizado para ser liviano y cargar rápido consumiendo muy pocos datos móviles, de modo que tus clientes puedan consultar la carta y enviar su pedido incluso con señal débil.",
  },
]

function MenuDigital() {
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const [selectedRubro, setSelectedRubro] = useState('Restaurante')
  const [activeIndex, setActiveIndex] = useState(1)
  const dragStartXRef = useRef(null)
  const didDragRef = useRef(false)
  const isAnnual = billingPeriod === 'annual'

  const totalItems = menuShowcases.length
  const goToIndex = (index) => {
    const normalized = ((index % totalItems) + totalItems) % totalItems
    setActiveIndex(normalized)
  }

  // Ordenar los 3 celulares para que el seleccionado siempre quede en el centro (índice 1)
  const leftIndex = (activeIndex - 1 + totalItems) % totalItems
  const centerIndex = activeIndex
  const rightIndex = (activeIndex + 1) % totalItems

  const orderedPhones = [
    { item: menuShowcases[leftIndex], originalIndex: leftIndex, slot: 'left' },
    { item: menuShowcases[centerIndex], originalIndex: centerIndex, slot: 'center' },
    { item: menuShowcases[rightIndex], originalIndex: rightIndex, slot: 'right' },
  ]

  const handlePointerDown = (e) => {
    dragStartXRef.current = e.clientX
    didDragRef.current = false
  }

  const handlePointerMove = (e) => {
    if (dragStartXRef.current === null) return
    if (Math.abs(e.clientX - dragStartXRef.current) > 10) {
      didDragRef.current = true
    }
  }

  const handlePointerUp = (e) => {
    if (dragStartXRef.current === null) return
    const deltaX = e.clientX - dragStartXRef.current
    dragStartXRef.current = null
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        goToIndex(activeIndex + 1)
      } else {
        goToIndex(activeIndex - 1)
      }
    }
  }

  const plans = digitalMenuPlans.map((plan) => {
    if (!plan.monthlyPrice) return plan

    return {
      ...plan,
      pricePrefix: null,
      price: isAnnual ? plan.annualPrice : plan.monthlyPrice,
      priceCurrency: isAnnual ? 'ARS/año' : 'ARS/mes',
      priceNote: isAnnual
        ? `${plan.annualSavings} de descuento`
        : `O ${plan.annualPrice} por año, ahorrá ${plan.annualSavings} con el plan anual`,
    }
  })

  return (
    <section className="projects-section projects-section--visible sitios-web-page menu-digital-page" aria-labelledby="menu-digital-title">
      <nav className="menu-top-nav" aria-label="Navegación de Menú Digital">
        <a href="/" className="menu-top-brand">
          <img src={oestackIcon} alt="Oestack" className="menu-top-brand-icon" />
          <span className="menu-top-brand-name">Menú Digital</span>
        </a>

        <div className="menu-top-links">
          <a href="/" className="menu-top-link">Inicio</a>
          <a href="#como-funciona-menu" className="menu-top-link">Modelos</a>
          <a href="#planes-menu-digital" className="menu-top-link">Precios</a>
          <a href="/#contacto" className="menu-top-link">Contacto</a>
        </div>

        <a href="#planes-menu-digital" className="menu-top-cta">Crear Menú</a>
      </nav>

      <header className="menu-hero-block">
        <span className="menu-eyebrow">TU MENÚ MÁS CERCA</span>
        <h1 className="sitios-web-title" id="menu-digital-title">
          Tu negocio empieza con un Menú Digital que enamora
        </h1>
        <p className="projects-subtitle sitios-web-subtitle">
          Modernicá tu carta, agilizá los pedidos y ofrecé una experiencia gastronómica única e inmediata.
        </p>
        <div className="menu-hero-actions">
          <a href="#planes-menu-digital" className="menu-btn-primary">Ver planes</a>
          <a href="#como-funciona-menu" className="menu-btn-secondary">Ver demostración</a>
        </div>
      </header>

      <section id="como-funciona-menu" className="menu-showcase-section" aria-label="Cómo funciona el menú digital">
        <video className="menu-showcase-bg-video" autoPlay loop muted playsInline aria-hidden="true"><source src={menuShowcaseVideo} type="video/webm" /></video>
        <span className="menu-eyebrow">CÓMO FUNCIONA</span>
        <h2 className="menu-section-heading">Mirá cómo se ve tu menú</h2>
        <p className="menu-section-copy">
          Seleccioná un modelo, girá el carrusel o deslizá para traerlo al centro en formato {selectedRubro.toLowerCase()}.
        </p>

        <div className="menu-rubro-pills" role="group" aria-label="Filtrar por rubro">
          {menuRubros.map((rubro) => (
            <button
              key={rubro}
              type="button"
              className={`menu-rubro-pill${selectedRubro === rubro ? ' is-active' : ''}`}
              aria-pressed={selectedRubro === rubro}
              onClick={() => setSelectedRubro(rubro)}
            >
              {rubro}
            </button>
          ))}
        </div>

        <div className="menu-carousel-shell">
          <button
            type="button"
            className="menu-carousel-btn menu-carousel-btn--prev"
            aria-label="Girar carrusel a la izquierda"
            onClick={() => goToIndex(activeIndex - 1)}
          >
            <ChevronLeft size={28} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <div
            className="menu-phones-stage menu-phones-stage--interactive"
            role="region"
            aria-label="Carrusel de celulares de menú digital"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              dragStartXRef.current = null
            }}
          >
            {orderedPhones.map(({ item, originalIndex, slot }) => {
              const isCenter = slot === 'center'
              return (
                <article
                  key={`${item.id}-${slot}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Seleccionar ${item.title}`}
                  onClick={() => {
                    if (didDragRef.current) return
                    if (!isCenter) goToIndex(originalIndex)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      if (!isCenter) goToIndex(originalIndex)
                    }
                  }}
                  className={`menu-phone-item menu-phone-item--${slot}${isCenter ? ' is-featured' : ' is-side'}`}
                >
                  <div className="menu-phone-device">
                    <span className="menu-phone-pill-notch" aria-hidden="true" />
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="menu-phone-screen-img"
                      draggable={false}
                    />
                    <div className="menu-phone-hover-overlay">
                      <a
                        href={item.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="menu-phone-demo-btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Ver demo en vivo
                      </a>
                    </div>
                  </div>
                  <h3 className="menu-phone-plan-label">{item.title}</h3>
                  <p className="menu-phone-plan-desc">{item.subtitle} · {selectedRubro}</p>
                </article>
              )
            })}
          </div>

          <button
            type="button"
            className="menu-carousel-btn menu-carousel-btn--next"
            aria-label="Girar carrusel a la derecha"
            onClick={() => goToIndex(activeIndex + 1)}
          >
            <ChevronRight size={28} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </section>

      <WebsiteBenefits
        benefits={digitalMenuBenefits}
        images={[
          {
            src: menuImage,
            alt: 'Vista de un menú digital para consultar desde el celular',
            objectPosition: 'center',
          },
          {
            src: menuImageTwo,
            alt: 'Vista alternativa de un menú digital',
            objectPosition: 'center',
          },
        ]}
      />

      <div id="planes-menu-digital" className="menu-digital-billing" role="group" aria-label="Período del plan">
        <button
          type="button"
          className={`menu-digital-billing-option${!isAnnual ? ' is-active' : ''}`}
          aria-pressed={!isAnnual}
          onClick={() => setBillingPeriod('monthly')}
        >
          Plan mensual
        </button>
        <button
          type="button"
          className={`menu-digital-billing-option${isAnnual ? ' is-active' : ''}`}
          aria-pressed={isAnnual}
          onClick={() => setBillingPeriod('annual')}
        >
          Plan anual
        </button>
      </div>

      <section className="sitios-web-plans menu-digital-plans" aria-label="Planes de menú digital">
        {plans.map((service) => <ServiceCard key={service.title} service={service} />)}
      </section>

      <MenuComparisonSection />

      <Faq id="preguntas-frecuentes-menu-digital" questions={digitalMenuFaqQuestions} animateOnView />

      <section className="menu-final-cta" aria-label="Llamado a la acción final">
        <h2 className="menu-final-cta-title">¿Listo para digitalizar tu menú hoy mismo?</h2>
        <p className="menu-final-cta-copy">
          Creá tu carta digital en minutos y empezá a recibir pedidos ordenados por WhatsApp.
        </p>
        <a href="#planes-menu-digital" className="menu-btn-primary">Crear menú ahora</a>
      </section>
    </section>
  )
}

export default MenuDigital

function MenuComparisonSection() {
  const [openGroups, setOpenGroups] = useState({
    catalogo: true,
    diseno: false,
    pedidos: false,
    metricas: false,
  });

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderGroup = (key, title, rows) => {
    const isOpen = !!openGroups[key];
    return (
      <>
        <tr className="group-row">
          <th colSpan={4} scope="colgroup">
            <button
              type="button"
              className="group-toggle-btn"
              aria-expanded={isOpen}
              onClick={() => toggleGroup(key)}
            >
              <span>{title}</span>
              <span className={isOpen ? "group-chevron" : "group-chevron is-collapsed"}>▾</span>
            </button>
          </th>
        </tr>
        {isOpen && rows.map(([feat, basic, premium, pro]) => (
          <tr key={feat}>
            <td>{feat}</td>
            <td data-label="Menú Básico">{basic}</td>
            <td data-label="Menú Premium">{premium}</td>
            <td data-label="Menú Pro">{pro}</td>
          </tr>
        ))}
      </>
    );
  };

  const ok = <span className="check" aria-label="Incluido">✓</span>;
  const no = <span className="dash" aria-label="No incluido">—</span>;

  return (
    <section className="oestack-comparison" aria-label="Comparativa de planes de menú digital">
      <div className="oestack-comparison__table-wrap">
        <table className="oestack-comparison__table">
          <thead>
            <tr>
              <th scope="col" className="col-feature">Funcionalidad</th>
              <th scope="col">
                <span className="plan-name">Menú Básico</span>
                <span className="plan-price">$16.000 <small>ARS/mes</small></span>
                <span className="plan-annual">$150.000/año · Ahorrá $42.000</span>
              </th>
              <th scope="col" className="is-featured">
                <span className="plan-badge">Más elegido</span>
                <span className="plan-name">Menú Premium</span>
                <span className="plan-price">$26.000 <small>ARS/mes</small></span>
                <span className="plan-annual">$250.000/año · Ahorrá $62.000</span>
              </th>
              <th scope="col">
                <span className="plan-name">Menú Pro</span>
                <span className="plan-price">$46.000 <small>ARS/mes</small></span>
                <span className="plan-annual">$390.000/año · Ahorrá $162.000</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {renderGroup("catalogo", "Catálogo y panel", [
              ["Panel autogestionable para editar productos, categorías y precios", ok, ok, ok],
              ["Productos con imagen, nombre, descripción y precio", ok, ok, ok],
              ["Menú adaptable a celulares, tablets y computadoras + código QR", ok, ok, ok],
              ["Secciones de productos destacados, combos y promociones", no, ok, ok],
            ])}
            {renderGroup("diseno", "Diseño y marca", [
              ["Diseño limpio, moderno y rápido de consultar", ok, ok, ok],
              ["Identidad visual personalizada (colores, logo y estilo)", no, ok, ok],
              ["Dominio propio (tunegocio.com.ar) y experiencia de marca blanca", no, no, ok],
            ])}
            {renderGroup("pedidos", "Pedidos y cobros", [
              ["Carrito con envío directo del pedido armado a WhatsApp", ok, ok, ok],
              ["Retiro en local o envío a domicilio + efectivo o transferencia", ok, ok, ok],
              ["Cobro guiado (alias copiable, cálculo de vuelto y notas por producto)", no, ok, ok],
              ["Cupones de descuento y reglas promocionales automatizadas", no, no, ok],
            ])}
            {renderGroup("metricas", "Métricas, multi-sucursal y soporte", [
              [
                "Estadísticas de productos más vistos y más pedidos",
                no,
                <span className="pill">Básicas</span>,
                <span className="pill is-pro">Analítica + píxeles</span>,
              ],
              ["Gestión multi-sucursal (horarios, catálogo y disponibilidad) y permisos por local", no, no, ok],
              ["Soporte prioritario y acompañamiento en la puesta en marcha", no, no, ok],
            ])}
          </tbody>
        </table>
      </div>
    </section>
  );
}
