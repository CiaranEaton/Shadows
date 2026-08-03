# Shadows — tatuaje y formación

Landing page de Shadows, estudio de tatuaje y formación para tatuadores en Bogotá.

Construido con **Astro 7 + Tailwind 4**. Sitio estático: no necesita servidor de aplicación.

---

## Arrancar

```bash
npm install
npm run dev      # desarrollo en localhost:4321
npm run build    # compila a dist/
npm run preview  # revisa el build antes de publicar
```

Requiere Node 22.12 o superior.

---

## Estructura

```
src/
  config.ts              ← TODOS los datos de contacto y del curso. Se edita acá y nada más.
  layouts/Layout.astro   ← head, fuentes, y el observador de scroll
  components/
    Fondo.astro          ← seis capas fijas: cromo, bruma, malla, sellos, rayas, grano, brasas
    Barra.astro          ← navegación + botón Acceder
    Hero.astro           ← el reel recortado dentro del glifo
    Obras.astro          ← retícula de cuatro obras
    Reel.astro           ← reproductor con detección de códec
    Tecnica.astro        ← cuatro tarjetas
    Cursos.astro         ← ficha del curso + roseta de fondo
    Marca.astro          ← la lámina y las tintas
    Reservar.astro       ← formulario con salida a WhatsApp o correo
    Pie.astro
  pages/index.astro      ← ensambla todo
  styles/global.css      ← tokens de Tailwind 4 (@theme) + los efectos que Tailwind no cubre
public/media/            ← glifo, video, fotos
```

## Dónde se edita qué

**Todo dato de contacto está en `src/config.ts`.** El número de WhatsApp aparece una sola vez en todo el proyecto. Los campos con `""` se muestran en la interfaz marcados con subrayado punteado dorado; al llenarlos, la marca desaparece sola.

Pendientes por llenar:

```ts
SITIO.direccion    // dirección del estudio
CURSO.duracion     // cuántas sesiones
CURSO.formato      // presencial, online o mixto
CURSO.cupos        // por grupo
CURSO.precio       // inversión
CURSO.fecha        // día y mes
```

---

## Decisiones de diseño que conviene no deshacer

**Cyan para tatuajes, oro para cursos.** Son dos negocios con públicos opuestos: quien quiere tatuarse y quien quiere aprender a tatuar. El color le dice al visitante en qué camino está sin que lea nada.

**"Reservar" es la acción principal; "Acceder" va discreto.** Quien ya compró un curso encuentra su entrada; quien viene a conocer no se confunde.

**El oro nunca lleva texto blanco.** `#ffc500` con texto blanco da 1,59:1 — invisible. Con texto `void` da 13,08:1. La clase `.btn-fuego` ya lo tiene resuelto. Un medidor que lea `backgroundColor` no detecta este problema en degradados: hay que muestrear píxeles.

**El reel corre dentro del glifo.** Es la pieza que más gustó al cliente. Usa `mask-image` con proporción **1398/1206**. Si se cambia la proporción de la caja, el recorte se deforma.

**El glifo se define una sola vez** como `--glifo` en `global.css` y se referencia con la clase `.sello`. Se usa catorce veces en la página.

---

## Lo que se verificó

Compilado y medido en ocho anchos, de 320 a 1440 px:

- Cero scroll horizontal
- Cero errores de JavaScript
- Cero imágenes rotas
- Contraste AA en todos los nodos de texto, midiendo el color final en sRGB (Tailwind 4 emite `oklab`, que hay que resolver antes de comparar)
- El formulario armando el mensaje correctamente por los dos canales

## Limitaciones conocidas

**Las tres fotos de tatuaje son de baja resolución** — `obra-buda` 205 px, `obra-oni` 262 px y `obra-craneo` 305 px de ancho. Vienen recortadas de afiches, así que en escritorio se estiran entre 1,1 y 1,6 veces y se ven blandas. Conviene reemplazarlas por fotos propias de al menos 840 px de ancho, con los mismos nombres de archivo. La del diseño del oni sí está en 840 px.

**Las fuentes vienen de Google Fonts.** La primera carga necesita internet. Si se quiere autohospedarlas, `npm i @fontsource/cinzel @fontsource/grenze-gotisch @fontsource/barlow @fontsource/barlow-condensed` e importarlas en el layout.

**El enlace de Facebook es de tipo `/share/`.** Funciona pero es opaco y puede cambiar; conviene reemplazarlo por la URL directa de la página.

---

## Próximo paso: vender cursos

Ver `BACKEND.md`. El resumen: esta landing **ya factura sin backend**, porque cobra por WhatsApp y correo. Conviene publicarla, validar que llegan solicitudes, y solo después construir el acceso y los pagos.
