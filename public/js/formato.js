export function formatearPrecio(numero, moneda = 'EUR') {
  if (typeof numero !== 'number' || !Number.isFinite(numero) || numero < 0) {
    return 'Consultar precio';
  }

  const opciones = {
    style: 'currency',
    currency: moneda,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  };

  try {
    const formateado = new Intl.NumberFormat('es-ES', opciones).format(numero);
    return `Desde ${formateado}`;
  } catch (_) {
    return `Desde ${numero} €`;
  }
}

export function enlaceWhatsApp(numero, mensaje) {
  if (!numero) return null;

  const soloDigitos = String(numero).replace(/\D/g, '');
  if (!soloDigitos) return null;

  const textoCodificado = encodeURIComponent(mensaje || '');
  return `https://wa.me/${soloDigitos}${textoCodificado ? `?text=${textoCodificado}` : ''}`;
}

export function enlaceTelefono(texto) {
  if (!texto) return null;
  const soloDigitos = String(texto).replace(/[\s\-()]/g, '');
  return `tel:${soloDigitos}`;
}

export function escaparHtml(texto) {
  if (!texto) return '';
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function mensajeProducto(producto) {
  const nombre = producto?.nombre || 'este producto';
  return `Hola, me interesa el ${nombre}. ¿Me dais más información?`;
}

export function generarId(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}