import { empresa, contacto, categorias, productos, servicios, ventajas } from './datos.js';
import { portada, tarjetasCategorias, tarjetasProductos, bloquesServicios, bloquesVentajas, seccionContacto, pie } from './plantillas.js';

function rellenarSecciones() {
  const productoDestacado = productos.find(p => p.destacado) || productos[0];

  document.getElementById('portada').innerHTML = portada(productoDestacado, empresa, contacto);
  document.getElementById('categorias').innerHTML = tarjetasCategorias(categorias);
  document.getElementById('productos').innerHTML = tarjetasProductos(productos, categorias, contacto);
  document.getElementById('servicios').innerHTML = bloquesServicios(servicios);
  document.getElementById('ventajas').innerHTML = bloquesVentajas(ventajas);
  document.getElementById('contacto').innerHTML = seccionContacto(contacto);
  document.getElementById('pie').innerHTML = pie(empresa, contacto, new Date().getFullYear());
}

function inicializarMenu() {
  const boton = document.querySelector('.menu-boton');
  const menu = document.getElementById('menu-principal');

  if (!boton || !menu) return;

  function abrirMenu() {
    boton.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function cerrarMenu() {
    boton.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function alternarMenu() {
    const expandido = boton.getAttribute('aria-expanded') === 'true';
    if (expandido) cerrarMenu();
    else abrirMenu();
  }

  boton.addEventListener('click', alternarMenu);

  menu.querySelectorAll('a').forEach(enlace => {
    enlace.addEventListener('click', cerrarMenu);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') {
      cerrarMenu();
      boton.focus();
    }
  });
}

function inicializarAnio() {
  const anioElement = document.querySelector('.pie-copyright');
  if (anioElement) {
    anioElement.textContent = anioElement.textContent.replace(/\d{4}/, new Date().getFullYear().toString());
  }
}

export function iniciar() {
  rellenarSecciones();
  inicializarMenu();
  inicializarAnio();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
}