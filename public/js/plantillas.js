import { escaparHtml, formatearPrecio, enlaceWhatsApp, mensajeProducto, generarId, enlaceTelefono } from './formato.js';
import { obtenerIcono } from './iconos.js';

export function portada(producto, empresa, contacto) {
  const nombre = escaparHtml(producto?.nombre || '');
  const frase = escaparHtml(producto?.frase || '');
  const precio = formatearPrecio(producto?.precio);
  const botonWhatsApp = enlaceWhatsApp(contacto?.whatsapp, mensajeProducto(producto));

  let botones = `
    <a href="#productos" class="boton boton-principal">Ver productos</a>
  `;

  if (botonWhatsApp) {
    botones += `
      <a href="${botonWhatsApp}" class="boton boton-secundario" target="_blank" rel="noopener">Contactar</a>
    `;
  }

  return `
    <div class="portada-contenido">
      <h1 id="portada-titulo" class="portada-titulo">${nombre}</h1>
      <p class="portada-frase">${frase}</p>
      <p class="portada-precio">${escaparHtml(precio)}</p>
      <div class="portada-botones">${botones}</div>
    </div>
  `;
}

export function tarjetasCategorias(categorias) {
  const tarjetas = categorias.map(cat => {
    const icono = obtenerIcono(cat.icono);
    const nombre = escaparHtml(cat.nombre);
    const id = generarId(cat.id);
    return `
      <a href="#cat-${id}" class="categoria-tarjeta" aria-label="${nombre}">
        <div class="categoria-icono" aria-hidden="true">${icono}</div>
        <span class="categoria-nombre">${nombre}</span>
      </a>
    `;
  }).join('');

  return `
    <div class="contenedor">
      <h2 id="categorias-titulo" class="seccion-titulo">Categorías</h2>
      <p class="seccion-subtitulo">Explora nuestras secciones y encuentra lo que necesitas</p>
      <div class="categorias-rejilla" role="list">${tarjetas}</div>
    </div>
  `;
}

export function tarjetasProductos(productos, categorias, contacto) {
  const productosPorCategoria = {};

  categorias.forEach(cat => {
    productosPorCategoria[cat.id] = productos.filter(p => p.categoria === cat.id);
  });

  const secciones = categorias.map(cat => {
    const lista = productosPorCategoria[cat.id] || [];
    const id = generarId(cat.id);

    if (lista.length === 0) {
      return `
        <section class="producto-categoria" id="cat-${id}" aria-labelledby="cat-${id}-titulo">
          <h3 id="cat-${id}-titulo" class="producto-categoria-titulo">${escaparHtml(cat.nombre)}</h3>
          <p class="producto-categoria-vacia">Pronto tendremos novedades aquí</p>
        </section>
      `;
    }

    const tarjetas = lista.map(prod => {
      const icono = obtenerIcono(prod.icono);
      const nombre = escaparHtml(prod.nombre);
      const frase = escaparHtml(prod.frase);
      const precio = escaparHtml(formatearPrecio(prod.precio));
      const whatsapp = enlaceWhatsApp(contacto?.whatsapp, mensajeProducto(prod));
      const botonTexto = whatsapp ? 'Lo quiero' : 'Consultar';
      const botonClase = whatsapp ? 'producto-boton' : 'producto-boton boton-secundario';
      const botonHref = whatsapp ? `href="${whatsapp}" target="_blank" rel="noopener"` : 'href="#" disabled';
      const botonAriaDisabled = whatsapp ? '' : 'aria-disabled="true"';

      return `
        <article class="producto-tarjeta">
          <div class="producto-imagen" aria-hidden="true">${icono}</div>
          <div class="producto-contenido">
            <h3 class="producto-nombre">${nombre}</h3>
            <p class="producto-frase">${frase}</p>
            <div class="producto-pie">
              <span class="producto-precio">${precio}</span>
              <a ${botonHref} class="${botonClase}" ${botonAriaDisabled}>${escaparHtml(botonTexto)}</a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    return `
      <section class="producto-categoria" id="cat-${id}" aria-labelledby="cat-${id}-titulo">
        <h3 id="cat-${id}-titulo" class="producto-categoria-titulo">${escaparHtml(cat.nombre)}</h3>
        <div class="productos-rejilla" role="list">${tarjetas}</div>
      </section>
    `;
  }).join('');

  return `
    <div class="contenedor">
      <h2 id="productos-titulo" class="seccion-titulo">Productos destacados</h2>
      <p class="seccion-subtitulo">Selección de lo mejor en cada categoría</p>
      ${secciones}
    </div>
  `;
}

export function bloquesServicios(servicios) {
  const bloques = servicios.map(serv => {
    const icono = obtenerIcono(serv.icono);
    const titulo = escaparHtml(serv.titulo);
    const texto = escaparHtml(serv.texto);
    return `
      <article class="bloque">
        <div class="bloque-icono" aria-hidden="true">${icono}</div>
        <h3 class="bloque-titulo">${titulo}</h3>
        <p class="bloque-texto">${texto}</p>
      </article>
    `;
  }).join('');

  return `
    <div class="contenedor">
      <h2 id="servicios-titulo" class="seccion-titulo">Servicios</h2>
      <p class="seccion-subtitulo">Te acompañamos antes, durante y después de tu compra</p>
      <div class="bloques-rejilla" role="list">${bloques}</div>
    </div>
  `;
}

export function bloquesVentajas(ventajas) {
  const bloques = ventajas.map(v => {
    const icono = obtenerIcono(v.icono);
    const titulo = escaparHtml(v.titulo);
    const texto = escaparHtml(v.texto);
    return `
      <article class="bloque">
        <div class="bloque-icono" aria-hidden="true">${icono}</div>
        <h3 class="bloque-titulo">${titulo}</h3>
        <p class="bloque-texto">${texto}</p>
      </article>
    `;
  }).join('');

  return `
    <div class="contenedor">
      <h2 id="ventajas-titulo" class="seccion-titulo">Por qué elegirnos</h2>
      <p class="seccion-subtitulo">Diferencias que notarás desde el primer momento</p>
      <div class="bloques-rejilla" role="list">${bloques}</div>
    </div>
  `;
}

export function seccionContacto(contacto) {
  const whatsapp = enlaceWhatsApp(contacto?.whatsapp, 'Hola, quiero más información.');
  const telefono = enlaceTelefono(contacto?.telefono);
  const email = contacto?.email ? `mailto:${escaparHtml(contacto.email)}` : null;
  const direccion = escaparHtml(contacto?.direccion || '');
  const horario = contacto?.horario || [];

  const enlaces = [];

  if (whatsapp) {
    enlaces.push(`
      <a href="${whatsapp}" class="contacto-boton-whatsapp" target="_blank" rel="noopener">
        ${obtenerIcono('whatsapp')}
        <span>Contactar por WhatsApp</span>
      </a>
    `);
  }

  if (telefono) {
    enlaces.push(`
      <a href="${telefono}" class="contacto-enlace">
        ${obtenerIcono('telefono')}
        <span>${escaparHtml(contacto.telefono)}</span>
      </a>
    `);
  }

  if (email) {
    enlaces.push(`
      <a href="${email}" class="contacto-enlace">
        ${obtenerIcono('email')}
        <span>${escaparHtml(contacto.email)}</span>
      </a>
    `);
  }

  const infoItems = [];

  if (direccion) {
    infoItems.push(`
      <p>${obtenerIcono('ubicacion')} ${direccion}</p>
    `);
  }

  if (horario.length > 0) {
    infoItems.push(`
      <p>${obtenerIcono('reloj')} ${horario.map(h => escaparHtml(h)).join(' • ')}</p>
    `);
  }

  return `
    <div class="contenedor contacto-contenido">
      <h2 id="contacto-titulo" class="seccion-titulo">Contacto</h2>
      <p class="seccion-subtitulo">Estamos para ayudarte. Escríbenos o ven a vernos.</p>
      <div class="contacto-enlaces">${enlaces.join('')}</div>
      ${infoItems.length > 0 ? `<div class="contacto-info">${infoItems.join('')}</div>` : ''}
    </div>
  `;
}

export function pie(empresa, contacto, anio) {
  const nombre = escaparHtml(empresa?.nombre || '');
  const redes = (contacto?.redes || []).map(red => {
    const url = escaparHtml(red.url);
    const nombreRed = red.nombre.toLowerCase();
    const icono = obtenerIcono(nombreRed);
    return `
      <a href="${url}" target="_blank" rel="noopener" aria-label="${escaparHtml(red.nombre)}">${icono}</a>
    `;
  }).join('');

  return `
    <div class="contenedor pie-contenido">
      <p class="pie-nombre">${nombre}</p>
      <p class="pie-copyright">&copy; ${anio} ${nombre}. Todos los derechos reservados.</p>
      <div class="pie-redes" role="list">${redes}</div>
    </div>
  `;
}