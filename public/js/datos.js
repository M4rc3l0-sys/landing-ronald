export const MONEDA = 'EUR';

export const empresa = {
  nombre: 'Ronald Servicios',
  lema: 'Tecnología que te acompaña',
  descripcion: 'Tu tienda de confianza para móviles, ordenadores, accesorios y audio. Reparación, soporte técnico e instalación con garantía.'
};

export const contacto = {
  whatsapp: '34600000000',
  telefono: '+34 600 000 000',
  email: 'hola@ronaldservicios.example',
  direccion: 'Calle Mayor 123, 28001 Madrid',
  horario: [
    'Lun–Vie 9:00–19:00',
    'Sáb 10:00–14:00',
    'Dom cerrado'
  ],
  redes: [
    { nombre: 'Instagram', url: 'https://instagram.com/ronaldservicios' },
    { nombre: 'Twitter', url: 'https://twitter.com/ronaldservicios' },
    { nombre: 'Facebook', url: 'https://facebook.com/ronaldservicios' }
  ]
};

export const categorias = [
  { id: 'moviles', nombre: 'Móviles', icono: 'movil' },
  { id: 'ordenadores', nombre: 'Ordenadores', icono: 'portatil' },
  { id: 'accesorios', nombre: 'Accesorios', icono: 'herramienta' },
  { id: 'audio', nombre: 'Audio', icono: 'auriculares' }
];

export const productos = [
  {
    id: 'iphone-15',
    categoria: 'moviles',
    nombre: 'iPhone 15',
    frase: 'El móvil que lo cambia todo. Chip A16 Bionic, Dynamic Island y USB‑C.',
    precio: 959,
    icono: 'movil',
    destacado: true
  },
  {
    id: 'samsung-s24',
    categoria: 'moviles',
    nombre: 'Samsung Galaxy S24',
    frase: 'IA en tu bolsillo. Pantalla brillante, cámara pro y 7 años de actualizaciones.',
    precio: 899,
    icono: 'movil',
    destacado: false
  },
  {
    id: 'xiaomi-14',
    categoria: 'moviles',
    nombre: 'Xiaomi 14',
    frase: 'Potencia compacta. Snapdragon 8 Gen 3, Leica y carga hiperrápida.',
    precio: 799,
    icono: 'movil',
    destacado: false
  },
  {
    id: 'macbook-air-m3',
    categoria: 'ordenadores',
    nombre: 'MacBook Air M3',
    frase: 'Ligereza y potencia. Chip M3, 18 h de batería y pantalla Liquid Retina.',
    precio: 1199,
    icono: 'portatil',
    destacado: false
  },
  {
    id: 'dell-xps-13',
    categoria: 'ordenadores',
    nombre: 'Dell XPS 13',
    frase: 'Ultraportátil premium. Intel Core Ultra, pantalla OLED y diseño icónico.',
    precio: 1299,
    icono: 'portatil',
    destacado: false
  },
  {
    id: 'asus-zenbook',
    categoria: 'ordenadores',
    nombre: 'ASUS Zenbook 14 OLED',
    frase: 'Creación sin límites. Intel Core Ultra, OLED 120 Hz y 1,2 kg.',
    precio: 1099,
    icono: 'portatil',
    destacado: false
  },
  {
    id: 'airpods-pro-2',
    categoria: 'audio',
    nombre: 'AirPods Pro 2',
    frase: 'Cancelación de ruido adaptativa, audio espacial y USB‑C.',
    precio: 279,
    icono: 'auriculares',
    destacado: false
  },
  {
    id: 'sony-wh1000xm5',
    categoria: 'audio',
    nombre: 'Sony WH-1000XM5',
    frase: 'La mejor cancelación de ruido. 30 h de batería y sonido Hi‑Res.',
    precio: 379,
    icono: 'auriculares',
    destacado: false
  },
  {
    id: 'carga-rapida-65w',
    categoria: 'accesorios',
    nombre: 'Cargador GaN 65 W',
    frase: 'Tres puertos, tamaño de bolsillo. Carga portátil, móvil y tablet a la vez.',
    precio: 49,
    icono: 'herramienta',
    destacado: false
  },
  {
    id: 'funda-magsafe',
    categoria: 'accesorios',
    nombre: 'Funda MagSafe Silicona',
    frase: 'Ajuste perfecto, imanes alineados y tacto suave. Protección con estilo.',
    precio: 59,
    icono: 'herramienta',
    destacado: false
  }
];

export const servicios = [
  {
    titulo: 'Reparación',
    texto: 'Cambiamos pantallas, baterías, puertos de carga y más. Piezas de calidad y garantía de 6 meses.',
    icono: 'herramienta'
  },
  {
    titulo: 'Soporte técnico',
    texto: 'Configuración, actualizaciones, eliminación de virus y asesoramiento. Presencial o remoto.',
    icono: 'portatil'
  },
  {
    titulo: 'Instalación',
    texto: 'Montamos tu equipo nuevo, migramos datos, configuramos correo, red y periféricos.',
    icono: 'escudo'
  }
];

export const ventajas = [
  {
    titulo: 'Garantía extendida',
    texto: 'Todos los productos nuevos tienen 3 años de garantía. Reparaciones con 6 meses de cobertura.',
    icono: 'escudo'
  },
  {
    titulo: 'Atención personalizada',
    texto: 'Te escuchamos y recomendamos lo que necesitas, no lo más caro. Sin letra pequeña.',
    icono: 'corazon'
  },
  {
    titulo: 'Envíos gratis',
    texto: 'Península y Baleares: envío 24–48 h sin coste a partir de 50 €. Recogida en tienda gratis.',
    icono: 'camion'
  },
  {
    titulo: 'Financiación fácil',
    texto: 'Paga a plazos sin intereses hasta 24 meses. Aprobación inmediata en tienda y online.',
    icono: 'tarjeta'
  }
];