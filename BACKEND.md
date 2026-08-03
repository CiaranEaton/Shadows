# Backend — venta de cursos con acceso

Indicaciones para quien vaya a construir la parte de pagos y acceso. La landing es estática; esto es lo que hay que agregarle.

**Aviso:** esto es orientación técnica, no asesoría legal ni financiera. Las condiciones, comisiones y requisitos de las pasarelas cambian seguido: verificá todo en la fuente antes de decidir.

---

## Lo primero: no rompas la landing

Astro genera HTML estático por defecto, y eso es exactamente por lo que la página carga rápido. **No pases todo el sitio a SSR** para agregar un login.

Astro permite decidir el modo por ruta. La landing sigue estática; solo el área de cursos se renderiza en el servidor:

```
src/pages/index.astro          → estático (prerender por defecto)
src/pages/acceder.astro        → SSR   (export const prerender = false)
src/pages/cursos/[slug].astro  → SSR   (export const prerender = false)
src/pages/api/*.ts             → endpoints del servidor
```

Necesitás un adaptador: `@astrojs/vercel`, `@astrojs/netlify` o `@astrojs/node`.

---

## Autenticación

**No implementes autenticación propia.** No guardes contraseñas, no armes tu propio manejo de sesiones. Es el lugar donde más fácil se cometen errores graves.

Usá un servicio. Para este proyecto, la opción más razonable es **Supabase**: trae autenticación, base de datos Postgres y almacenamiento en un solo lugar, con un plan gratuito amplio y buena integración con Astro. Alternativas: Clerk (mejor experiencia, más caro) o Auth.js.

Con Supabase alcanza con correo y clave, o enlace mágico al correo — que para este público es incluso mejor, porque no hay contraseña que olvidar.

---

## Pagos en Colombia

Acá está la decisión con más consecuencias. **Stripe no cubre bien los medios de pago locales colombianos.** Lo que la gente realmente usa es PSE, Nequi y botón Bancolombia.

Pasarelas que sí operan en Colombia:

| Pasarela | Nota |
|---|---|
| **Wompi** | De Bancolombia. PSE, Nequi, tarjetas, corresponsales |
| **Mercado Pago** | Buena documentación, muy usado |
| **PayU Latam** | El más veterano de la región |
| **ePayco** | Local, integración sencilla |

Verificá comisiones y tiempos de desembolso de cada una: cambian y varían según el volumen.

**Requisitos que hay que tener listos antes de integrar:** RUT y cuenta bancaria empresarial. Ninguna pasarela seria habilita cobros sin eso.

### El flujo correcto

```
1. El usuario elige el curso y le da a Comprar
2. Tu backend crea la orden en tu base de datos (estado: pendiente)
3. Redirección a la pasarela
4. La pasarela cobra
5. La pasarela llama a tu WEBHOOK  ← acá se confirma, no antes
6. El webhook verifica la firma y marca la orden como pagada
7. El usuario entra y ya tiene acceso
```

**El punto 5 es el que se hace mal.** Nunca des acceso porque el usuario volvió a una URL de "pago exitoso": eso se falsifica escribiendo la dirección a mano. El acceso se otorga **solo** cuando el webhook confirma, y siempre validando la firma que manda la pasarela.

---

## Proteger el contenido

Si los videos del curso quedan en `public/`, cualquiera con el enlace se los descarga y los comparte. Se acabó el negocio.

Los videos van en almacenamiento privado con **URLs firmadas que expiran**:

- **Supabase Storage** — si ya usás Supabase, es lo más directo
- **Cloudflare Stream** o **Bunny Stream** — más apropiados para video: entregan HLS, tokens firmados y transcodificación por unos pocos dólares al mes

El servidor entrega la URL firmada **solo después de comprobar en la base de datos que ese usuario compró ese curso**. La comprobación es del lado del servidor, siempre.

---

## Modelo de datos mínimo

```
usuarios        id · correo · creado_en
cursos          id · slug · titulo · precio_cop · publicado
lecciones       id · curso_id · titulo · orden · video_id · duracion
ordenes         id · usuario_id · curso_id · estado · monto · ref_pasarela · creado_en
inscripciones   usuario_id · curso_id · otorgado_en        ← el permiso vive acá
progreso        usuario_id · leccion_id · segundos · completada
```

`inscripciones` es la tabla que manda. Se escribe **únicamente** desde el webhook.

---

## Errores que hay que evitar

- **Gatear con JavaScript en el cliente.** Esconder un `<div>` no protege nada; el contenido ya viajó al navegador.
- **Claves de API en componentes.** Todo lo que esté en un `.astro` sin `export const prerender = false` puede terminar en el navegador. Las claves secretas van en variables de entorno del servidor y solo se usan en endpoints.
- **Confiar en el precio que manda el cliente.** El monto se toma de tu base de datos, nunca del formulario.
- **Webhook sin verificar firma.** Cualquiera podría llamarlo y regalarse cursos.
- **Pasar todo el sitio a SSR.** Perdés la velocidad, que es el argumento de venta.

---

## Cumplimiento en Colombia

Tres cosas que hay que resolver con un contador y un abogado, no por tu cuenta:

**Datos personales.** La Ley 1581 de 2012 regula el tratamiento de datos. Al recibir correos, nombres y teléfonos hace falta política de tratamiento de datos y autorización explícita del titular.

**Facturación electrónica.** La DIAN exige factura electrónica a los obligados. Si vas a cobrar cursos, tenés que saber si entrás y desde cuándo.

**Derecho de retracto.** El Estatuto del Consumidor (Ley 1480 de 2011) otorga cinco días hábiles de retracto en ventas a distancia. Hay excepciones que podrían aplicar a contenido digital ya consumido, pero **esto no lo definas vos**: definí la política con un abogado y escribila en los términos antes de vender el primer curso.

---

## Por dónde empezar

1. Terminar la landing estática (secciones 00 a 08). Ya vende por WhatsApp y correo, así que **ya factura sin backend**.
2. Publicarla y validar que llegan solicitudes.
3. Recién entonces: Supabase con correo y enlace mágico, y una página `/acceder` que no haga nada más que entrar.
4. Un solo curso a mano, con la inscripción otorgada manualmente después de un pago por transferencia. Sirve para probar todo el circuito sin integrar pasarela.
5. Con eso funcionando, integrar la pasarela y el webhook.

Ese orden permite cobrar desde la semana uno y deja lo complejo para cuando ya haya ingresos que lo justifiquen.
