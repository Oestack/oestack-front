import "../components/MenuComparison.css";
import { useState } from 'react'
import { QrCode, PanelsTopLeft, ListChecks, Palette } from 'lucide-react'
import menuImage from '../assets/menu.webp'
import menuImageTwo from '../assets/menu2.webp'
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

const digitalMenuPlans = [
  {
    title: 'Carta básica',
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
    title: 'Carta Premium',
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
    title: 'Carta Pro',
    description: 'Herramientas avanzadas para escalar ventas, fidelizar clientes y gestionar múltiples puntos de venta.',
    monthlyPrice: '$46.000',
    annualPrice: '$390.000',
    annualSavings: '$162.000',
    badgeLabel: 'Más elegido',
    includesTitle: 'Incluye todo lo de Carta Premium, más:',
    includes: [
      'Gestión multi-sucursal con configuración independiente de horarios, catálogo y disponibilidad.',
      'Usuarios y permisos por local para delegar la administración de forma segura.',
      'Dominio propio personalizado (Ej: tunegocio.com.ar) y experiencia de marca blanca.',
      'Cupones de descuento y reglas promocionales automatizadas.',
      'Analítica completa y conexión con píxeles de seguimiento (Meta / Google) para campañas de marketing.',
      'Soporte prioritario y acompañamiento en la puesta en marcha.',
    ],
    /*AGREGAR ESTO
    badgeLabel: '¿Necesitás una integración especial con tu sistema de gestión, comandas en cocina o un desarrollo a medida? Consultanos y armamos una propuesta adaptada a tu operación.',
    */
  },
]

const digitalMenuFaqQuestions = [
  {
    question: '¿El cliente debe descargar alguna aplicación para ver la carta?',
    description: 'No. El menú funciona como una Web App ultra rápida. El cliente simplemente escanea el código QR de la mesa con la cámara de su celular y el menú se abre al instante en el navegador, sin necesidad de descargas ni registros previos.',
  },
  {
    question: '¿Es posible configurar el menú digital en varios idiomas (multilenguaje)?',
    description: 'Sí. Podemos programar la carta digital para que detecte automáticamente el idioma predeterminado del teléfono del cliente (por ejemplo, Inglés o Portugués) o le permita cambiar de idioma mediante un botón visible, facilitando enormemente la atención a turistas y clientes internacionales.',
  },
  {
    question: '¿El menú digital permite recibir pedidos para Delivery o Take Away además de la atención en mesa?',
    description: 'Sí, totalmente. El sistema se puede configurar para ofrecer tres modalidades según el caso: consumo en el local (seleccionando el número de mesa), retiro por el local (Take Away) o envío a domicilio (Delivery), solicitando en este último caso la dirección y los datos de envío correspondientes.',
  },
  {
    question: '¿Podemos incluir fotos, alérgenos y filtros por tipo de dieta?',
    description: 'Totalmente. Diseñamos la experiencia de usuario (UX) para destacar imágenes tentadoras de tus productos, incluir etiquetas claras (Apto Celíacos/Sin TACC, Vegano, Vegetariano) e integrar filtros de búsqueda rápida por categorías o ingredientes.',
  },
  {
    question: '¿Qué sucede si hay mala conexión a internet o Wi-Fi en el establecimiento?',
    description: 'Optimizamos el menú digital con tecnologías PWA (Progressive Web App) y código liviano para que cargue consumiendo un mínimo de datos móviles, incluso con señal débil o intermitente.',
  },
]

function MenuDigital() {
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const isAnnual = billingPeriod === 'annual'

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
      <h1 className="sitios-web-title" id="menu-digital-title">
        Menú Digital
      </h1>
      <p className="projects-subtitle sitios-web-subtitle">
        <span className="projects-subtitle-lead">Tu menú</span>
        <span className="projects-subtitle-accent">más cerca</span>
      </p>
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
      <div className="menu-digital-billing" role="group" aria-label="Período del plan">
        <button
          type="button"
          className={`menu-digital-billing-option${!isAnnual ? ' is-active' : ''}`}
          aria-pressed={!isAnnual}
          onClick={() => setBillingPeriod('monthly')}
        >
          Plan mensual
        </button>
        <button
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
                  {/* Oestack Menu Comparison Table */}
      <MenuComparisonSection />
      {/* /Oestack Menu Comparison Table */}
      <Faq id="preguntas-frecuentes-menu-digital" questions={digitalMenuFaqQuestions} animateOnView />
    
      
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
              <span className={isOpen ? "group-chevron" : "group-chevron is-collapsed"}>{"\u25BE"}</span>
            </button>
          </th>
        </tr>
        {isOpen && rows.map(([feat, basic, premium, pro]) => (
          <tr key={feat}>
            <td>{feat}</td>
            <td data-label="Carta B\u00e1sica">{basic}</td>
            <td data-label="Carta Premium">{premium}</td>
            <td data-label="Carta Pro">{pro}</td>
          </tr>
        ))}
      </>
    );
  };

  const ok = <span className="check" aria-label="Incluido">{"\u2713"}</span>;
  const no = <span className="dash" aria-label="No incluido">{"\u2014"}</span>;

  return (
    <section className="oestack-comparison" aria-label="Comparativa de planes de men\u00fa digital">
      <div className="oestack-comparison__table-wrap">
        <table className="oestack-comparison__table">
          <thead>
            <tr>
              <th scope="col" className="col-feature">Funcionalidad</th>
              <th scope="col">
                <span className="plan-name">{"Carta B\u00e1sica"}</span>
                <span className="plan-price">$16.000 <small>ARS/mes</small></span>
                <span className="plan-annual">{"$150.000/a\u00f1o \u00b7 Ahorr\u00e1 $42.000"}</span>
              </th>
              <th scope="col" className="is-featured">
                <span className="plan-badge">{"M\u00e1s elegido"}</span>
                <span className="plan-name">Carta Premium</span>
                <span className="plan-price">$26.000 <small>ARS/mes</small></span>
                <span className="plan-annual">{"$250.000/a\u00f1o \u00b7 Ahorr\u00e1 $62.000"}</span>
              </th>
              <th scope="col">
                <span className="plan-name">Carta Pro</span>
                <span className="plan-price">$46.000 <small>ARS/mes</small></span>
                <span className="plan-annual">{"$390.000/a\u00f1o \u00b7 Ahorr\u00e1 $162.000"}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {renderGroup("catalogo", "Cat\u00e1logo y panel", [
              ["Panel autogestionable para editar productos, categor\u00edas y precios", ok, ok, ok],
              ["Productos con imagen, nombre, descripci\u00f3n y precio", ok, ok, ok],
              ["Men\u00fa adaptable a celulares, tablets y computadoras + c\u00f3digo QR", ok, ok, ok],
              ["Secciones de productos destacados, combos y promociones", no, ok, ok],
            ])}
            {renderGroup("diseno", "Dise\u00f1o y marca", [
              ["Dise\u00f1o limpio, moderno y r\u00e1pido de consultar", ok, ok, ok],
              ["Identidad visual personalizada (colores, logo y estilo)", no, ok, ok],
              ["Dominio propio (tunegocio.com.ar) y experiencia de marca blanca", no, no, ok],
            ])}
            {renderGroup("pedidos", "Pedidos y cobros", [
              ["Carrito con env\u00edo directo del pedido armado a WhatsApp", ok, ok, ok],
              ["Retiro en local o env\u00edo a domicilio + efectivo o transferencia", ok, ok, ok],
              ["Cobro guiado (alias copiable, c\u00e1lculo de vuelto y notas por producto)", no, ok, ok],
              ["Cupones de descuento y reglas promocionales automatizadas", no, no, ok],
            ])}
            {renderGroup("metricas", "M\u00e9tricas, multi-sucursal y soporte", [
              [
                "Estad\u00edsticas de productos m\u00e1s vistos y m\u00e1s pedidos",
                no,
                <span className="pill">{"B\u00e1sicas"}</span>,
                <span className="pill is-pro">{"Anal\u00edtica + p\u00edxeles"}</span>,
              ],
              ["Gesti\u00f3n multi-sucursal (horarios, cat\u00e1logo y disponibilidad) y permisos por local", no, no, ok],
              ["Soporte prioritario y acompa\u00f1amiento en la puesta en marcha", no, no, ok],
            ])}
          </tbody>
        </table>
      </div>
    </section>
  );
}
