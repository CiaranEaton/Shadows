/**
 * Configuración del sitio. Todo dato de contacto vive acá y solo acá.
 * En el mockup el número aparecía cuatro veces; en el proyecto, una.
 */

export const SITIO = {
  nombre: "Shadows",
  bajada: "Tatuaje y formación",
  ciudad: "Bogotá",
  // TODO: dirección del estudio, pendiente de confirmar
  direccion: "",
} as const;

export const CONTACTO = {
  whatsapp: "573157698600",
  correo: "Camilomartinart@gmail.com",
  instagram: "https://www.instagram.com/camilo_shadows",
  // TODO: reemplazar por la URL directa de la página.
  // El enlace /share/ funciona pero es opaco y puede cambiar.
  facebook: "https://www.facebook.com/share/1DAAr8nAMc/",
} as const;

/** Arma un enlace de WhatsApp con el mensaje ya escrito. */
export function wa(mensaje: string): string {
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/** Mensajes por contexto: así se sabe de dónde salió el clic sin preguntar. */
export const MENSAJES = {
  reservar: "Hola, quiero reservar una sesión de tatuaje.",
  sesion: "Hola, quiero agendar mi sesión de tatuaje.",
  curso: "Hola, quiero comprar el curso Del óleo al tatuaje. ¿Cómo hago el pago?",
} as const;

/** Datos del curso. Los vacíos se marcan en la interfaz como pendientes. */
export const CURSO = {
  titulo: "Del óleo al tatuaje",
  modalidad: "Teórico y práctico",
  publico: "Tatuadores en ejercicio",
  duracion: "",  // TODO
  formato: "",   // TODO
  cupos: "",     // TODO
  precio: "",    // TODO
  fecha: "",     // TODO
  temario: [
    "Conoce tu propia calibración.",
    "Análisis de la materia como pincelada.",
    "Comprensión de los niveles de inyección, desde lo más superficial hasta el tope máximo.",
    "Interpretación de imagen y su correlación con el análisis cerebral de cada artista.",
    "Relación de calibración de bobina contra stroke.",
  ],
} as const;
