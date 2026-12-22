import type { PageKey, Lang } from "./routes";

export const metadata = {
  home: {
    es: {
      title: "HVAC industrial en Querétaro y el Bajío | Avantrik",
      description: "Ingeniería para plantas industriales en Querétaro y el Bajío. Diseñamos, instalamos y mantenemos sistemas de climatización, ventilación y bombeo.",
    },
    en: {
      title: "Industrial HVAC in Querétaro and the Bajío | Avantrik",
      description: "Engineering for industrial plants in Querétaro and the Bajío. We design, install and maintain HVAC, ventilation and pumping systems.",
    },
  },
  about: {
    es: {
      title: "Sobre Avantrik | Ingeniería Industrial y Energética en Querétaro",
      description: "Conoce Avantrik: empresa de ingeniería en Querétaro especializada en HVAC industrial, ingeniería eléctrica, BMS y eficiencia energética para industrias y edificios.",
    },
    en: {
      title: "About Avantrik | Industrial & Energy Engineering in Querétaro",
      description: "Meet Avantrik: an engineering firm in Querétaro, Mexico specializing in industrial HVAC, electrical engineering, BMS and energy efficiency for industry and buildings.",
    },
  },
  contact: {
    es: {
      title: "Contacto | Avantrik Ingeniería Industrial en Querétaro",
      description: "Solicita una cotización para HVAC industrial, ductos, auditorías energéticas o ingeniería eléctrica en Querétaro y el Bajío.",
    },
    en: {
      title: "Contact | Avantrik Industrial Engineering in Querétaro",
      description: "Request a quote for industrial HVAC, ductwork, energy audits or electrical engineering in Querétaro and the Bajío region.",
    },
  },
  calculator: {
    es: {
      title: "Calculadora de Ahorro Energético HVAC en Querétaro | Avantrik",
      description: "Calcula cuánto puedes ahorrar en energía eléctrica con automatización de aire acondicionado, almacenamiento térmico y optimización de planta de agua helada.",
    },
    en: {
      title: "HVAC Energy Savings Calculator in Querétaro | Avantrik",
      description: "Estimate how much you can save on electricity through HVAC automation, thermal energy storage and chilled water plant optimization.",
    },
  },
  audits: {
    es: {
      title: "Auditorías Energéticas Industriales en Querétaro | Avantrik",
      description: "Auditorías energéticas para plantas en Querétaro y el Bajío. Identificamos dónde se consume más energía y qué medidas pueden reducir el gasto eléctrico.",
    },
    en: {
      title: "Industrial Energy Audits in Querétaro | Avantrik",
      description: "Industrial energy audits in Querétaro and the Bajío. Identify major sources of consumption and practical ways to lower electricity costs.",
    },
  },
  hvac: {
    es: {
      title: "Instalación y mantenimiento HVAC en Querétaro | Avantrik",
      description: "Instalación de unidades paquete, ductos y ventilación para plantas industriales en Querétaro y el Bajío. Solicita una visita técnica para cotizar tu proyecto.",
    },
    en: {
      title: "HVAC Installation and Maintenance in Querétaro | Avantrik",
      description: "Packaged HVAC units, ductwork and ventilation for industrial facilities in Querétaro and the Bajío. Request a site visit and a project quote.",
    },
  },
  electrical: {
    es: {
      title: "Ingeniería Eléctrica Industrial en Querétaro | Avantrik",
      description: "Diseño e instalación de sistemas de baja y media tensión y tableros eléctricos para plantas en Querétaro y el Bajío. Auditorías de seguridad eléctrica.",
    },
    en: {
      title: "Industrial Electrical Engineering in Querétaro | Avantrik",
      description: "Low- and medium-voltage systems, switchboard design and installation, and electrical safety audits for industrial plants in Querétaro and the Bajío.",
    },
  },
  geothermal: {
    es: {
      title: "Sistemas Geotérmicos Industriales en Querétaro | Avantrik",
      description: "Calefacción y refrigeración geotérmica para plantas y edificios en Querétaro y el Bajío. Evaluamos cómo reducir el consumo energético y las emisiones.",
    },
    en: {
      title: "Industrial Geothermal Systems in Querétaro | Avantrik",
      description: "Geothermal heating and cooling for plants and buildings in Querétaro and the Bajío. Explore options to reduce energy use and emissions.",
    },
  },
  products: {
    es: {
      title: "Ductos galvanizados a medida en Querétaro | Avantrik",
      description: "Cotiza ductos rectangulares de lámina galvanizada en Querétaro. Consulta medidas, calibres del 18 al 26 y modelos 3D de codos, reducciones y conexiones.",
    },
    en: {
      title: "Custom Galvanized Ductwork in Querétaro | Avantrik",
      description: "Request a quote for rectangular galvanized steel ductwork in Querétaro. Explore 18 to 26 gauge options and 3D models of elbows, reducers and fittings.",
    },
  },
  privacy: {
    es: {
      title: "Aviso de Privacidad | Avantrik",
      description: "Aviso de privacidad de Avantrik: qué datos personales recabamos a través del sitio, para qué los usamos y cómo ejercer tus derechos ARCO.",
    },
    en: {
      title: "Privacy Notice | Avantrik",
      description: "Avantrik's privacy notice: what personal data we collect through the website, what we use it for, and how to exercise your data rights.",
    },
  },
} satisfies Record<PageKey, Record<Lang, { title: string; description: string }>>;
