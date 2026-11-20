import { getImage } from "../shared/images";
import { Category, type Product } from "../types";
export const HERRAMIENTA_HIDRAULICA_NEUMATICA: Product[] = [
  {
    id: "desmontadora-montallantas-semiautomatica-rin-10-24pulgadas",
    name: 'Desmontadora Montallantas Rin 10-24" semiautomática ',
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "",
    description:
      "Optimice la operatividad de su taller con la desmontadora Big Red, una solución de alto desempeño diseñada para el manejo preciso de rines desde 10 hasta 24 pulgadas. Su sistema semiautomático agiliza significativamente el montaje y desmontaje de neumáticos, reduciendo el esfuerzo físico y maximizando la productividad por servicio. Construida con acero de alta resistencia, esta máquina garantiza estabilidad y durabilidad en entornos de trabajo pesado, proporcionando un manejo seguro que protege tanto la integridad del rin como la del operario.",
    price: 6800000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/desmontadora-semiautomatica.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/desmontadora-semiautomatica.webp",
      ),
    ],
    specs: {
      "Tipo de máquina": "Desmontadora / montallantas semiautomática",
      Aplicación: "Autos, SUV y camionetas ligeras",
      "Sistema de trabajo": "Electro-neumático",
      "Rango de rines": "10” – 24” aprox.",
      "Sujeción exterior": "10” – 21”",
      "Sujeción interior": "12” – 24”",
      "Potencia del motor": "0.75 – 1.1 kW",
      "Alimentación eléctrica": "110V o 220V según versión",
      "Presión de aire requerida": "8 – 10 bar",
      "Fuerza destalonadora": "2500 kg aprox.",
      "Diámetro máximo de llanta": "960 – 1040 mm",
      "Ancho máximo de rueda": "330 – 355 mm",
    },
  },
  {
    id: "grua-hidraulica-2-toneladas",
    name: "Grua hidráulica de 2 toneladas plegable T-1475",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "",
    description:
      "Optimice el movimiento de cargas pesadas en su taller con la grúa hidráulica T-1475, diseñada para ofrecer máxima potencia en un formato compacto y funcional. Su estructura de acero para servicio pesado garantiza una estabilidad superior durante las maniobras más exigentes, permitiendo elevar hasta 2 toneladas con total seguridad. La versatilidad es su mayor ventaja: cuenta con patas plegables que facilitan un almacenamiento rápido, liberando espacio crítico en el área de trabajo cuando no está en uso. Además, su sistema de 4 ruedas giratorias proporciona una maniobrabilidad excepcional, permitiendo desplazar y posicionar componentes pesados con precisión y mínimo esfuerzo.",
    price: 1900000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/grua-hidraulica-2ton.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/grua-hidraulica-2ton.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/grua-hidraulica-2ton-recogida.webp",
      ),
    ],
    specs: {
      "Capacidad de Carga": "2 Toneladas",
      "Rango de Elevación": "0 - 2380 mm",
      "Rango de Trabajo del Brazo": "1050 - 1550 mm",
      "Material de Construcción": "Acero estructural de alta resistencia",
      Movilidad: "4 ruedas giratorias de alta resistencia",
      Almacenamiento: "Sistema de patas plegables hacia arriba",
    },
  },
  {
    id: "rampa-elevador-neumatico",
    name: "Rampa o elevador Hidroneumática 1000 lbs Industrial",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "",
    description:
      "Optimice el servicio técnico y la ergonomía de su taller con esta rampa de accionamiento hidroneumático, diseñada para ofrecer una elevación rápida, fluida y sin esfuerzo manual. Con una capacidad de carga de 1000 Lbs, es la plataforma ideal para el mantenimiento profesional de motocicletas, permitiendo alcanzar una altura de trabajo de hasta 800 mm para un acceso total a los componentes mecánicos.",
    price: 3800000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/rampa-neumatica.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/rampa-neumatica.webp",
      ),
    ],
    specs: {
      "Acción ": "Neumática",
      Capacidad: "1000 Lb",
      "Altura mínima": "200mm",
      "Altura máxima": "800mm",
      "Peso total": "158.5 Kg",
      Medidas: "70cm x 78cm x 240cm",
    },
  },
  {
    id: "vulcanizadora-parches-neumatico-manual",
    name: "Vulcanizadora de parches para neumáticos manual",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "",
    description:
      "Asegure reparaciones de alta calidad con esta vulcanizadora manual, una herramienta esencial para la restauración térmica de neumáticos. Equipada con un sistema de temperatura constante automática, esta máquina garantiza una aplicación de calor uniforme, permitiendo que los parches se integren perfectamente a la estructura del neumático. Su diseño versátil es ideal para trabajar con neumáticos de tubo (neumáticos con cámara), cubiertas de tamaño pequeño y neumáticos de vacío (tubeless), convirtiéndola en una solución integral para talleres de servicio automotriz.",
    price: 950000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/vulcanizadora-manual.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/vulcanizadora-manual.webp",
      ),
    ],
    specs: {
      Voltaje: "220 voltios",
      Potencia: "500w",
      "Rango de temperatura": "145-165 °C",
      "Medidas de empaque": "32.5x19x39 Cm",
    },
  },

  {
    id: "grapadora-neumatica-tipo-bea",
    name: "Grapadora neumática tipo BEA",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "",
    description:
      "Grapadora neumática profesional para carpintería.Apta para clavos en forma de código de 4 a 16 mm, clavos en forma de U, etc. Buena herramienta para la fabricación de muebles, decoración de automóviles, decoración de interiores.",
    price: 320000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/grapadora-neumatica-tipo-bea.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/grapadora-neumatica-tipo-bea.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/grapadora-neumatica-tipo-bea-frente.webp",
      ),
    ],
    specs: {
      "Ancho de los hombros del clavo": "12.8 mm",
      "Longitud adecuada del clavo": "4 - 16 mm",
      "Presión de aire": "58 - 87 PSI",
      "Especificaciones del clavo": "21 GA",
    },
  },
  {
    id: "engrasadora-neumatica-6kg",
    name: "Engrasadora neumática de 6kg",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "Wufu",
    description:
      "Herramienta diseñada para la lubricación eficiente en talleres mecánicos, mantenimiento industrial y maquinaria pesada, utilizando aire comprimido para un flujo continuo de grasa.",
    price: 1400000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/engrasadora-neumatica-6kg.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/engrasadora-neumatica-6kg.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/engrasadora-neumatica-6kg-detras.webp",
      ),
    ],
    specs: {
      "Índice de compresión": "50:1",
      "Presión De Aire": "87 - 116 PSI",
      "Presión de salida": "4350 - 5800 PSI",
      "Capacidad del barril": "6 kg",
      "Capacidad de la bomba": "0.85 L/min",
    },
  },
  {
    id: "engrasadora-neumatica-30kg",
    name: "Engrasadora neumática de 30kg",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "",
    description:
      "Diseñada para la lubricación eficiente de maquinaria pesada y vehículos, utilizando aire comprimido para facilitar la aplicación de grasa a alta presión.",
    price: 1800000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/engrasadora-neumatica-30kg.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/engrasadora-neumatica-30kg.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/engrasadora-neumatica-30kg-filtro-regulador.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/engrasadora-neumatica-30kg-tapa.webp",
      ),
    ],
    specs: {
      "Capacidad del barril": "30KG",
      "Presión de aire": "72.5 - 116 PSI",
      "Máx. Presión de fluido": "5800 PSI",
      "Diámetro del cilindro": "70 mm",
      "Consumo de aire": "8 bar",
      "Diámetro de tubo de succión": "32 mm",
      "Conexión de entrada de aire": "¼",
      "Conexión de salida de aceite": "¼",
    },
  },
  {
    id: "mototool-1-4",
    name: "Mototool 1/4",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "Wufu",
    description:
      "Herramienta multifuncional de alta precisión. Perfecta para cortar PVC, madera y cerámica, además de realizar desbaste de imperfecciones. Especializada en acabados estéticos de alta calidad, permitiendo pulidos tipo espejo en metales y limpieza profunda en piezas delicadas como joyería.",
    price: 200000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/mototool-1-4.webp",
    ),
    images: [
      getImage("productos/herramienta-hidraulica-neumatica/mototool-1-4.webp"),
      getImage("productos/herramienta-hidraulica-neumatica/mototool-caja.webp"),
    ],
    specs: {
      "Revoluciones por Minuto": "25000 RPM",
      "Presión de trabajo": "90 PSI",
      "Consumo de aire": "4 CFM",
      "entrada de aire": "1/4 NPT",
    },
  },

  {
    id: "destornillador-neumatico-1-4",
    name: "Desornillador Neumático de 1/4",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "Wufu",
    description:
      "Optimizado para aplicaciones que requieren velocidad y ciclos de trabajo frecuentes, este destornillador de 1/4 destaca en líneas de montaje de electrodomésticos y equipos tecnológicos. Al priorizar la rapidez sobre el torque extremo, facilita un ensamblaje dinámico y preciso, reduciendo los tiempos muertos en la estación de trabajo. Es una solución confiable para quienes buscan estandarizar la calidad de sus acabados en tareas de atornillado repetitivo con un manejo ligero y eficiente.",
    price: 250000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/destornillador-neumatico.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/destornillador-neumatico.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/destornillador-neumatico-atras.webp",
      ),
    ],
    specs: {
      "Revoluciones por Minuto": "8000 RPM",
      "Presión de trabajo": "90 PSI",
      "Consumo de aire": "3 CFM",
      "entrada de aire": "1/4 NPT",
    },
  },

  {
    id: "taladro-neumatico-mandril-3-8",
    name: "Taladro Neumático Mandril de 3/8",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "Wufu",
    description:
      "Taladro neumático ideal para tareas de perforación, bruñido y aserrado en diversos materiales.",
    price: 190000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/taladro-neumatico-mandril.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/taladro-neumatico-mandril.webp",
      ),
    ],
    specs: {
      Velocidad: "1800 RPM",
      "Presión de trabajo": "90 PSI",
      "NO es recersible": "",
      "entrada de aire": "1/4 NPT",
    },
  },
  {
    id: "cincelador-neumatico",
    name: "Cincelador Neumático",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "Wufu",
    description:
      "Herramienta diseñada para tareas de corte, desbaste, remachado y demolición ligera en metal o mampostería",
    price: 190000,
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/cincelador-neumatico.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/cincelador-neumatico.webp",
      ),
    ],
    specs: {
      "Golpes por minuto": "4500 GPM",
      "Presión de trabajo": "90 PSI",
      "Consumo de aire": "4 CFM",
      "Entrada de aire": "1/4 NPT",
    },
  },

  {
    id: "Pulidora-ga7020-180mm-7-pulgadas",
    name: "Pulidora GA7020 180mm (7 pulgadas)",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "",
    description:
      "La Makita GA7020 es una herramienta de alto rendimiento diseñada para aplicaciones industriales exigentes. Gracias a su potente motor de 2,200W y su construcción robusta, es la elección ideal para cortes y desbastes en metalmecánica, construcción pesada y mantenimiento industrial en condiciones extremas.",
    price: 1200000,
    warranty: "1 año",
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/pulidora-ga7020.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/pulidora-ga7020.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/pulidora-ga7020-caja.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/pulidora-ga7020-disco.webp",
      ),
    ],
    specs: {
      Modelo: "GA7020",
      "Tipo velocidad": "Fijo",
      "Largo del cable": "2 metros",
      "Diámetro del disco": "180mm (7 pulgadas)",
      Velocidad: "8500 RPM",
      "Potencia nominal": "2200 W",
      Voltaje: "110 V",
    },
  },

  {
    id: "esmeril-makita-gb602",
    name: "Esmeril Makita GB602",
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "",
    description:
      "El Makita GB602 es un esmeril de banco compacto pero robusto, diseñado para ofrecer un mantenimiento constante de herramientas y piezas metálicas con una estabilidad excepcional. Gracias a su motor tipo condensador dividido, garantiza una alta eficiencia operativa con una reducción significativa del ruido y las vibraciones, lo que lo hace ideal para talleres industriales y estaciones de afilado profesional.",
    price: 1100000,
    warranty: "1 año",
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/esmeril-maquita-gb602.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/esmeril-maquita-gb602.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/esmeril-maquita-gb602-cable.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/esmeril-maquita-gb602-uso.webp",
      ),
    ],
    specs: {
      Modelo: "GB602",
      "Potencia de entrada absorbida": "250 V",
      "Velocidad sin carga": "2850 / 3450 min⁻¹",
      "Diámetro del disco": "180mm (7 pulgadas)",
      "Máx. Anchura de la muela": "16 mm",
      "Diámetro de la muela abrasiva": "150 mm",
      "VoltajeIncertidumbre del ruido (Factor K)": "3 dB(A)",
      "Tamaño del orificio": "12,7 mm",
    },
  },

  {
    id: "Pulidora-makita-4-1-2-pulgadas",
    name: 'Pulidora Makita 4-1/2" (9557PBX1) - Kit Industrial',
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "",
    description:
      'La Makita 9557PBX1 combina la potencia de un motor de 900W con un diseño de interruptor de paleta extra largo para mayor comodidad y seguridad. Esta referencia es un "best-seller" industrial gracias a su construcción laberíntica que sella el motor y los rodamientos contra el polvo, garantizando una vida útil superior en trabajos de metalmecánica y construcción.',
    price: 1100000,
    promoPrice: 480000,
    warranty: "1 año",
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/Pulidora-makita-4-1-2-pulgadas-caja.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/Pulidora-makita-4-1-2-pulgadas-caja.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/Pulidora-makita-4-1-2-pulgadas-corte.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/Pulidora-makita-4-1-2-pulgadas.webp",
      ),
    ],
    specs: {
      Modelo: "9557PBX1",
      Potencia: "900 W",
      Diámetro: "115mm (4-1/2)",
      Velocidad: "11000 RPM",
      "Rosca de Eje": "5/8″ – 11 UNC",
      Amperaje: "7.5A",
      "Longitud Total": "10-3/4″",
      "Peso Neto": "2,9 kg",
    },
  },

  {
    id: "taladro-percutor-makita-hp1630",
    name: 'Taladro Percutor Makita HP1630',
    category: Category.HERRAMIENTA_HIDRAULICA_NEUMATICA,
    brand: "",
    description:
      'El Taladro Percutor Makita HP1630 cuenta con un potente motor de 710 W y velocidad variable para perforar concreto, acero y madera. Ofrece función de percusión y rotación, diseño ergonómico y capacidad de perforación de hasta 16 mm en concreto, ideal para trabajos de construcción, instalación y mantenimiento.',
    price: 650000,
    promoPrice: 520000,
    warranty: "1 año",
    image: getImage(
      "productos/herramienta-hidraulica-neumatica/taladro-percutor-makita-hp1630.webp",
    ),
    images: [
      getImage(
        "productos/herramienta-hidraulica-neumatica/taladro-percutor-makita-hp1630.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/taladro-percutor-makita-hp1630-punta.webp",
      ),
      getImage(
        "productos/herramienta-hidraulica-neumatica/taladro-percutor-makita-hp1630-uso.webp",
      ),
    ],
    specs: {
      Modelo: "HP1630",
      Potencia: "710 W",
      'Velocidad sin carga': "0-3.200",
      Capacidad: 'concreto 16 mm(5/8″), madera 30 mm(1/2"), acero 13 mm(1-3/16")',
      "Peso Neto": "2,1 kg",
    },
  },
];
