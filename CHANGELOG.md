# Cambios realizados

## Hero

- El Hero ahora ocupa exactamente el alto de la pantalla usando una unidad de viewport dinámica, evitando el salto visual que ocurre en navegadores móviles con la barra de direcciones.
- El contenido se alinea a la misma grilla reutilizable (`Container`) que usa el resto del sitio, en lugar de tener su propio ancho y padding independientes.
- El bloque de texto quedó centrado verticalmente de forma equilibrada, calculando el espacio disponible por encima del indicador de scroll en vez de centrarse sobre el alto total de la pantalla.
- Se mejoró la jerarquía visual añadiendo un pequeño acento de línea junto al texto superior ("Handmade in Peru"), sin alterar el copy ni los colores existentes.
- El botón "Discover RAKU" se rediseñó con un efecto de relleno deslizante al pasar el cursor, transición lenta y elegante, y un estado de foco visible para accesibilidad, eliminando cualquier apariencia de botón por defecto.
- Se añadió una animación de entrada muy sutil (fade + desplazamiento leve) para el texto y el botón, escalonada en el tiempo, implementada solo con CSS, sin librerías externas.
- Se agregó un indicador de scroll animado en la parte inferior del Hero para invitar a continuar navegando.
- Se respeta la preferencia de accesibilidad "reducir movimiento": si el usuario la tiene activada, las animaciones se desactivan automáticamente.
- No se modificó el texto, la imagen, los colores ni la tipografía originales del Hero.

## Navbar

- El Navbar ahora usa el mismo componente `Container` que el Hero, garantizando que ambos compartan exactamente el mismo ancho máximo y los mismos márgenes en todos los tamaños de pantalla.
- No se modificó su contenido, estilos visuales, ni comportamiento de scroll.

## Footer

- Aún no existe un componente Footer en el proyecto, por lo que no se realizaron cambios en esta sección.

## Otros cambios relevantes

- Se creó el componente reutilizable `Container`, que centraliza el ancho máximo y el padding usados por Hero y Navbar, evitando duplicar esos valores.
- Se eliminó por completo el componente `Manifesto` (archivo y cualquier referencia), ya que no estaba en uso y dependía de una librería no instalada en el proyecto.

## Archivos modificados

- components/Hero.tsx
- components/Navbar.tsx
- components/Container.tsx (nuevo)
- app/globals.css
- components/Manifesto.tsx (eliminado)

---

# Sistema oficial de animaciones RAKU

## Objetivo

Construir una base reutilizable de animaciones para todo el sitio (Fade Up, Fade In, Fade Left, Fade Right, Scale In, Stagger Children y Page Reveal), sin instalar ninguna librería externa, usando solo CSS moderno y capacidades nativas de React/Next.js. Esta entrega es únicamente la infraestructura: ningún componente existente (Hero, Navbar, etc.) fue modificado ni conectado todavía a este sistema.

## Archivos modificados

- lib/animations/tokens.ts (nuevo)
- lib/animations/types.ts (nuevo)
- lib/animations/useInView.ts (nuevo)
- lib/animations/useReducedMotion.ts (nuevo)
- lib/animations/animations.module.css (nuevo)
- lib/animations/Reveal.tsx (nuevo)
- lib/animations/Stagger.tsx (nuevo)
- lib/animations/PageReveal.tsx (nuevo)
- lib/animations/index.ts (nuevo)

## Cambios realizados

- Se creó la carpeta `lib/animations/` como punto único de verdad para todas las animaciones del sitio.
- Se centralizaron los valores compartidos (duraciones, curvas de easing, distancias de desplazamiento, tamaño de escala y separación entre elementos escalonados) en un solo archivo de tokens, para que ningún componente futuro tenga que inventar sus propios tiempos o distancias.
- Se creó `Reveal`, un componente reutilizable que envuelve cualquier contenido y lo anima cuando entra en el viewport, soportando las cinco animaciones pedidas (Fade Up, Fade In, Fade Left, Fade Right, Scale In) a través de una sola prop.
- Se creó `Stagger`, que envuelve una lista de elementos (por ejemplo, ítems de navegación o tarjetas) y anima cada uno con un pequeño retraso incremental respecto al anterior, reutilizando `Reveal` internamente.
- Se creó `PageReveal`, una cortina de entrada de página que se retira con una animación de barrido al cargar, pensada para usarse a futuro en el layout raíz.
- Todas las animaciones respetan automáticamente la preferencia del sistema operativo "reducir movimiento": si está activada, el contenido aparece de inmediato, sin animar.
- Se añadió un punto de entrada único (`index.ts`) para que cualquier componente futuro importe todo el sistema (componentes, hooks y tokens) desde una sola ruta.
- Se verificó el proyecto completo con TypeScript, ESLint y un build de producción: no quedó ningún error.

## Decisiones técnicas

- **Solo se anima `opacity` y `transform`**, las dos únicas propiedades que el navegador puede animar en la capa de composición sin recalcular diseño ni repintar la página, lo que mantiene las animaciones fluidas incluso en dispositivos modestos.
- **Detección de visibilidad con `IntersectionObserver` nativo** en vez de escuchar el evento de scroll, evitando el costo de rendimiento de recalcular posiciones en cada pixel de desplazamiento.
- **`will-change` se aplica solo mientras la animación está en curso** y se retira en cuanto termina (estado "done"), en lugar de dejarlo indefinidamente, evitando que los elementos animados consuman memoria de GPU de forma permanente una vez asentados.
- **`Stagger` y `PageReveal` son Server Components**: no envían JavaScript adicional al navegador. Solo `Reveal` y los dos hooks (`useInView`, `useReducedMotion`) son Client Components, minimizando el peso del sistema en el bundle final.
- **Doble protección para "reducir movimiento"**: se respeta tanto a nivel de CSS (`@media (prefers-reduced-motion: reduce)`, funciona incluso si React aún no hidrató) como a nivel de React (hook `useReducedMotion`), evitando cualquier parpadeo de contenido invisible.
- **La prop `as` de `Reveal`/`Stagger`** permite renderizar el elemento HTML semánticamente correcto (por ejemplo `li` dentro de una lista, o `article` dentro de una grilla) en lugar de forzar siempre un `div`, para no romper la semántica del HTML cuando se use sobre listas o secciones existentes.
- **Colores reutilizados, no nuevos**: `PageReveal` usa por defecto la variable de color ya existente en el proyecto (`--color-charcoal`), sin introducir ningún color nuevo, preservando la identidad visual de la marca.

---

# Sección BrandStatement

## Objetivo

Crear la primera sección después del Hero: un bloque editorial de lujo (`BrandStatement`) que presente la esencia de la marca, inspirado en sitios como Loro Piana, Aesop y The Row, usando exclusivamente el sistema de animaciones creado en `lib/animations`.

## Archivos modificados

- components/BrandStatement.tsx (nuevo)
- app/page.tsx (se integró la sección justo después del Hero)

## Cambios realizados

- Se creó `BrandStatement`, una sección de fondo ivory con mucho espacio en blanco, altura mínima de 90vh y composición completamente centrada.
- El contenido (etiqueta superior, título, texto y botón) está alineado a la misma grilla que el resto del sitio mediante el componente `Container` ya existente.
- El botón "Our Philosophy" reutiliza el mismo lenguaje visual del botón del Hero (borde fino, relleno deslizante en hover), pero en la paleta invertida para fondo claro.
- La entrada de los cuatro bloques de contenido (etiqueta, título, texto, botón) se anima con `Stagger` del sistema de animaciones, sin CSS ni librerías adicionales.
- Se integró la sección en `app/page.tsx` inmediatamente después de `<Hero />`, sin modificar ni Hero ni Navbar.

## Decisiones técnicas

- **Cero colores nuevos**: todos los tonos (ivory, earth, stone, charcoal) provienen de la paleta ya definida en `globals.css`, usados como valores hexadecimales igual que en Hero/Navbar para mantener consistencia de código.
- **Tipografía y colores heredados por defecto**: el título y el texto no fijan color explícito; heredan `--foreground` (charcoal) y el color de párrafo global ya definidos, en vez de repetir valores.
- **`min-h-[90dvh]`** en lugar de `90vh`, replicando la misma corrección de viewport dinámico ya aplicada en el Hero para que la altura sea consistente en navegadores móviles.

---

# Infraestructura de revisión visual (Playwright)

## Objetivo

Preparar el proyecto para generar capturas de pantalla automáticas (Desktop, Tablet, Mobile) cada vez que se termine una feature, sin modificar ningún componente visual existente.

## Archivos modificados

- package.json (nueva dependencia `@playwright/test` y script `screenshots`)
- package-lock.json
- playwright.config.ts (nuevo)
- tests/visual/capture.spec.ts (nuevo)
- .gitignore (se excluyen las carpetas generadas por Playwright)
- lib/animations/useInView.ts (corrección de un error de hidratación)
- lib/animations/useReducedMotion.ts (corrección de un error de hidratación)

## Cambios realizados

- Se instaló `@playwright/test` como dependencia de desarrollo y se descargó el navegador Chromium necesario para ejecutar las capturas.
- Se creó `playwright.config.ts` con tres perfiles de viewport: Desktop (1440×900), Tablet (768×1024) y Mobile (390×844).
- Se configuró el arranque automático del servidor de desarrollo (`npm run dev`) solo si no hay uno corriendo ya en la URL configurada; si ya existe uno activo, lo reutiliza en vez de duplicarlo o fallar.
- Se creó `tests/visual/capture.spec.ts`, el script que navega a la página principal, espera a que cargue, recorre toda la página en scroll para que las animaciones de entrada terminen de dispararse, y genera una captura de página completa por cada viewport.
- Todas las capturas se guardan en `/screenshots/` en la raíz del proyecto, con nombres predecibles (`home-desktop.png`, `home-tablet.png`, `home-mobile.png`) que se sobrescriben en cada ejecución.
- Se agregó el comando `npm run screenshots` como punto de entrada único.
- Se excluyeron del control de versiones las carpetas generadas (`/screenshots/`, `/test-results/`, `/playwright-report/`, `/blob-report/`, `/playwright/.cache/`).
- **Se encontraron y corrigieron dos errores reales de hidratación** en `lib/animations/useInView.ts` y `useReducedMotion.ts` (ver Decisiones técnicas): el proyecto ya no reporta ningún error en el overlay de desarrollo de Next.js.
- Se verificó el flujo completo de punta a punta: TypeScript, ESLint, `next build` y una ejecución real de `npm run screenshots`, confirmando visualmente el contenido de las capturas generadas.

## Decisiones técnicas

- **`@playwright/test` en vez de un script manual con `child_process`**: su opción nativa `webServer` (arrancar el servidor solo si hace falta, reutilizar uno existente, apagarlo al terminar) resuelve exactamente el requisito de "levantar el proyecto si es necesario" de forma multiplataforma, en vez de reimplementar manualmente el manejo de procesos.
- **Solo se instaló el navegador Chromium**, no los tres motores que Playwright soporta, ya que basta un renderizador consistente para revisión visual y así se reduce el tiempo de instalación y espacio en disco.
- **Corrección de hidratación en `useInView`**: el valor inicial dependía de `typeof IntersectionObserver === "undefined"`, verdadero tanto en el servidor (que no tiene ese objeto) como en un navegador sin soporte, pero falso en cualquier navegador real — esto hacía que el HTML del servidor y el primer render del cliente no coincidieran. Ahora ambos arrancan siempre en `false`, y la detección real ocurre solo dentro del efecto (que nunca corre en el servidor).
- **Misma corrección en `useReducedMotion`**: leer `window.matchMedia(...)` en el valor inicial del estado hacía que el primer render del cliente pudiera diferir del servidor si el sistema operativo del visitante tiene activada la preferencia de "reducir movimiento". Ahora también arranca en `false` en ambos lados, y el valor real se sincroniza dentro del efecto tras montar.
- **Recorrido de scroll antes de capturar**: como las animaciones de `lib/animations` se disparan por `IntersectionObserver`, una captura de página completa sin scroll real dejaba secciones como `BrandStatement` invisibles (opacidad 0). El script ahora recorre toda la página en incrementos antes de fotografiar, garantizando que cada sección haya disparado su animación al menos una vez.

---

# Sección Craftsmanship

## Objetivo

Crear la sección "Craftsmanship" debajo de `BrandStatement`, para transmitir que las prendas de RAKU se crean artesanalmente y no se producen en masa: dos columnas en desktop (texto + placeholder editorial vertical para futura fotografía), estética editorial con mucho espacio en blanco, sin tarjetas, sombras ni bordes gruesos.

## Archivos modificados

- components/Craftsmanship.tsx (nuevo)
- app/page.tsx (se integró la sección debajo de BrandStatement)
- tests/visual/capture.spec.ts (ajuste de tiempos de espera, ver Decisiones técnicas)

## Cambios realizados

- Se creó `Craftsmanship`: fondo ivory, altura mínima de 100vh (con la misma corrección `dvh` usada en Hero y BrandStatement), alineada a la grilla mediante `Container`.
- En desktop (`lg:` y superior) el contenido se organiza en dos columnas: etiqueta + título + texto a la izquierda, placeholder vertical de proporción editorial (3:4, sin foto real todavía) a la derecha. En tablet y mobile ambas columnas se apilan verticalmente.
- Debajo de las dos columnas se añadió la línea de cierre "Handwoven in Peru.", centrada.
- El texto izquierdo (etiqueta, título, párrafo) se anima con `Stagger`; el placeholder de imagen usa `Reveal` con animación `fade-right`; la línea de cierre usa `Reveal` con `fade-up`. Ninguna animación nueva fuera del sistema existente.
- Se integró la sección en `app/page.tsx` inmediatamente después de `<BrandStatement />`.
- Se ejecutaron y verificaron TypeScript, ESLint, `next build` y `npm run screenshots`, revisando visualmente las tres capturas (Desktop, Tablet, Mobile) hasta confirmar que todo el contenido se renderiza correctamente.

## Decisiones técnicas

- **Placeholder sin tarjeta**: el bloque para la futura fotografía es un rectángulo plano en tono "sand" de la paleta existente, sin borde, sombra ni esquinas redondeadas, cumpliendo explícitamente "sin tarjetas, sin sombras, sin bordes gruesos".
- **Corte de columnas en `lg:` (1024px) y no en `md:` (768px)**: el pedido distingue explícitamente "Desktop: dos columnas" del resto de breakpoints, así que Tablet (768px) permanece en una sola columna apilada y solo Desktop pasa a dos columnas.
- **Bug encontrado y corregido — `Stagger` dentro de una grilla de dos columnas**: `Stagger` no envuelve sus hijos en un elemento propio (usa un Fragment), así que al colocarlo como hijo directo de un `grid` de 2 columnas, sus 3 elementos internos (etiqueta, título, párrafo) se repartieron como si fueran celdas independientes de la grilla, rompiendo el layout. Se corrigió envolviendo `Stagger` en un `div` normal, de forma que la grilla solo vea dos hijos directos (columna de texto y columna de imagen). Este comportamiento de `Stagger` queda documentado aquí porque puede repetirse si se reutiliza dentro de otra grilla CSS en el futuro.
- **Bug encontrado y corregido — último elemento de la página nunca se revelaba**: el `rootMargin` por defecto de `useInView` reduce el borde inferior del viewport en un 10% (para revelar el contenido un poco antes de que sea completamente visible). El último elemento de toda la página no tiene forma de "subir" más allá de esa franja excluida, porque no existe más scroll posible: quedó demostrado con Playwright que su `getBoundingClientRect()` caía siempre dentro del 10% inferior excluido, así que nunca se marcaba como visible. Se corrigió pasando `rootMargin="0px"` puntualmente en ese `Reveal` (la línea "Handwoven in Peru."), sin cambiar el comportamiento por defecto del resto del sistema.
- **Ajuste al script de capturas**: se añadió una pausa de 1s al llegar al final del scroll (antes de volver arriba) y se subió la espera final de 500ms a 800ms, dando tiempo suficiente a que las animaciones con mayor `delay` (como la línea de cierre) terminen antes de fotografiar. Este ajuste se descubrió y verificó usando la propia infraestructura de capturas creada en la entrega anterior.

---

# Rediseño del Hero

## Objetivo

Rediseñar por completo el layout del Hero (manteniendo la imagen y el logo) para que se sienta cinematográfico y silencioso, inspirado en Loro Piana, Apple, Aesop, The Row y Brunello Cucinelli: menos texto, mucho más aire, composición centrada, un CTA sin apariencia de botón, y mayor profundidad fotográfica. Se refinó también el Navbar (más aire alrededor del logo, menú más refinado), explícitamente pedido junto con el Hero.

## Archivos modificados

- components/Hero.tsx (rediseño completo del layout)
- components/Navbar.tsx (refinamiento de espaciado y menú)
- components/Container.tsx (se agregó soporte opcional para la prop `style`)

## Cambios realizados

- El contenido del Hero se movió del costado izquierdo al centro visual de la pantalla, tanto horizontal como verticalmente.
- Se redujo el tamaño del bloque de texto: título más pequeño y con mayor interlineado ("respira" en vez de estar comprimido), subtítulo reescrito como una sola línea corta y elegante ("Ancestral craftsmanship, made for generations."), reemplazando el párrafo largo anterior.
- El botón "Discover RAKU" se convirtió en un enlace de texto minimalista con un subrayado que se revela en hover, eliminando por completo la caja/borde que lo hacía parecer un botón de formulario.
- Se añadió una línea vertical extremadamente sutil debajo del CTA, y se conservó (afinándolo) el indicador de scroll minimalista existente.
- Se rediseñó el overlay de la fotografía: un degradado vertical suave para los bordes superior e inferior, más un degradado radial enfocado detrás del bloque de texto central, dando profundidad cinematográfica sin aplanar la fotografía.
- Se refinó el Navbar: más altura/aire alrededor del logo, mayor tracking en el menú, y un subrayado animado en hover en lugar del simple cambio de opacidad anterior.
- No se agregaron secciones nuevas ni se modificaron BrandStatement o Craftsmanship.
- Se ejecutaron y verificaron TypeScript, ESLint, `next build` y `npm run screenshots`, con revisión visual (incluyendo recortes a resolución completa y medición de contraste) de las tres capturas.

## Decisiones técnicas

- **Bug encontrado y corregido — contraste insuficiente del subtítulo y el CTA**: al centrar el texto sobre el área más clara de la fotografía (cielo y ladera de montaña), el subtítulo y el CTA quedaban casi ilegibles. Se midió el contraste real (aprox. 2.3:1 sobre fondo, muy por debajo del mínimo WCAG AA de 4.5:1) en vez de confiar solo en la impresión visual. Se corrigió con tres capas trabajando juntas: un degradado radial más concentrado y oscuro detrás del bloque de texto, una sombra de texto de dos capas (una ajustada para el borde del glifo, una difusa para profundidad — la misma técnica que usan los subtítulos de video), y opacidades de texto ligeramente más altas.
- **`Container` ahora acepta una prop `style` opcional**: era necesaria para aplicar el `textShadow` a todo el bloque de texto del Hero de una sola vez (la propiedad se hereda a los hijos). Cambio retrocompatible: no afecta ningún uso existente en Navbar, BrandStatement o Craftsmanship.
- **Se mantuvieron las animaciones `hero-fade-in` existentes (CSS puro) en vez de migrar a `lib/animations`**: el Hero es contenido visible de inmediato al cargar la página, no contenido revelado por scroll, así que una animación simple disparada al montar es la herramienta correcta — usar `Reveal` (basado en `IntersectionObserver`) sería una complejidad innecesaria para este caso.
- **Se interpretó "Solo rediseñar el Hero" como el área cinematográfica Hero+Navbar**, ya que el propio pedido detalla cambios explícitos para el Navbar (aire del logo, menú refinado, integración con la foto) inmediatamente antes de esa instrucción. Se aplicaron únicamente los tres cambios pedidos explícitamente para Navbar, sin tocar su lógica de scroll ni su estructura.

---

# Refinamiento sutil del Hero y el Navbar

## Objetivo

Un pase de pulido extremadamente sutil sobre el Hero y el Navbar existentes (sin rediseñar ni mover bloques), buscando que la fotografía se sienta más editorial, el texto lea mejor sin oscurecer la imagen, y el Navbar transmita más cuidado tipográfico — nada que un visitante señale como "diferente", pero que se sienta mejor resuelto.

## Archivos modificados

- components/Hero.tsx
- components/Navbar.tsx
- app/globals.css (solo la duración de la animación del indicador de scroll)

## Cambios realizados

- **Viñeta nueva para dirigir la mirada hacia la artesana**: se añadió una tercera capa de overlay, un degradado radial centrado en su posición que se mantiene completamente transparente ahí y solo oscurece muy levemente las esquinas del encuadre, sin aplanar ni oscurecer el resto de la fotografía.
- **Contraste del subtítulo reforzado puntualmente**: el degradado radial que ya oscurecía el área detrás del texto se agrandó e intensificó ligeramente (cubriendo mejor la línea del subtítulo, no solo el título), y la sombra de texto compartida se intensificó un poco. El subtítulo pasó de blanco 85% a 90% de opacidad.
- **Espaciado afinado entre título, subtítulo y CTA**: el subtítulo se acercó un poco al título (relación de lectura más cercana) y el CTA "Discover RAKU" se separó un poco más del subtítulo (para marcar la transición de "leer" a "actuar"). Cambios de unos pocos píxeles, no de estructura.
- **Indicador de scroll más minimalista**: línea y punto ligeramente más pequeños y tenues, y animación más lenta (1.8s → 2.4s) para una sensación más silenciosa.
- **Navbar más elegante**: los enlaces del menú ahora tienen algo más de tracking (0.28em → 0.3em), peso tipográfico más ligero, y una microinteracción de opacidad (75% en reposo, 100% al pasar el cursor) sumada al subrayado que ya existía.
- No se movió ningún bloque, no se tocó la composición del Hero, ni se modificaron BrandStatement o Craftsmanship.

## Validación

- Se creó un commit local de respaldo (`9d9c169`) antes de tocar Hero/Navbar, como red de seguridad.
- Se generaron capturas antes y después de los tres cambios (Desktop, Tablet, Mobile) y se compararon recortes ampliados de las zonas afectadas (subtítulo, menú), confirmando una mejora perceptible pero discreta, sin regresiones de layout.
- TypeScript, ESLint, `next build` y `npm run screenshots` verificados sin errores.

## Decisiones técnicas

- **La viñeta se implementó como una capa adicional, no reemplazando las dos existentes**: mantener las capas de contraste ya afinadas en la entrega anterior intactas y sumar solo el efecto de enfoque hacia la artesana, en vez de reajustar todo el sistema de overlays de una vez, minimiza el riesgo de reintroducir el problema de contraste ya resuelto antes.
- **El refuerzo de contraste se concentró en el subtítulo**, que en las capturas de referencia caía sobre la zona más clara y neblinosa de la montaña (menor contraste natural que el título, que cae sobre la silueta oscura del cerro); título y CTA ya leían bien y no se tocaron más allá de compartir la sombra de texto ligeramente más fuerte.

---

# Capa cinematográfica: scroll, parallax y profundidad

## Objetivo

Convertir la página en una experiencia continua y cinematográfica —no una serie de animaciones de entrada aisladas— extendiendo exclusivamente el sistema de animaciones ya existente en `lib/animations` (sin instalar librerías nuevas): parallax muy sutil, un Hero que se desvanece durante el scroll, revelados distintos para títulos y párrafos, y una velocidad de aparición propia por sección.

## Archivos modificados

- lib/animations/tokens.ts (nuevos tokens `PARALLAX` y `SCROLL_FADE_SHRINK`)
- lib/animations/useScrollTracker.ts (nuevo)
- lib/animations/Parallax.tsx (nuevo)
- lib/animations/ScrollFade.tsx (nuevo)
- lib/animations/index.ts (se exportan las piezas nuevas)
- components/Hero.tsx
- components/BrandStatement.tsx
- components/Craftsmanship.tsx
- app/layout.tsx (se conectó `PageReveal`, que existía desde la entrega de animaciones pero nunca se había usado)
- app/globals.css (nuevo keyframe `hero-image-drift`)

## Cambios realizados

- **Dos primitivas nuevas en el sistema de animaciones, no una librería aparte**: `Parallax` (arrastre vertical sutil mientras el elemento atraviesa el viewport) y `ScrollFade` (opacidad + elevación + achique a medida que el usuario avanza a través de un bloque). Ambas comparten un único hook de bajo nivel (`useScrollTracker`) que ya trae activación por `IntersectionObserver`, `requestAnimationFrame` y respeto a "reducir movimiento" — la misma disciplina de rendimiento que ya regía `Reveal`.
- **El Hero ahora se desvanece, se eleva ligeramente y se achica con el scroll** (`ScrollFade` envolviendo el bloque de texto y el indicador de scroll), dando la sensación de que el contenido se disuelve hacia la sección siguiente en vez de simplemente desaparecer de la pantalla.
- **La fotografía del Hero tiene ahora dos movimientos independientes**: un parallax sutil ligado al scroll (`Parallax`, capa separada del texto) y una deriva continua e imperceptible (`hero-image-drift`, un zoom/desplazamiento de 22 segundos en CSS puro) que le da la sensación de "fotografía viva" incluso sin que el usuario haga scroll.
- **Títulos y párrafos ya no comparten el mismo tipo de revelado**: los títulos usan `fade-up` con mayor distancia y duración (entrada más "grande" y deliberada); los párrafos usan `fade-in` (aparecen sin desplazarse, más suaves). Esta distinción se aplicó de forma consistente en BrandStatement y Craftsmanship.
- **Cada sección tiene su propio ritmo**: BrandStatement usa retrasos más espaciados (sensación meditativa, acorde a ser el primer respiro después del Hero cinematográfico); Craftsmanship usa retrasos más ajustados (sensación más precisa y densa, acorde a su contenido de dos columnas).
- **El placeholder de imagen de Craftsmanship** ahora entra con `scale-in` (en vez de `fade-right`, para reforzar la sensación de profundidad) y, una vez asentado, tiene su propio parallax sutil independiente del texto.
- **Microinteracciones en ambos CTA**: "Discover RAKU" (Hero) se desplaza 4px hacia la derecha al pasar el cursor, sumado al subrayado que ya existía; "Our Philosophy" (BrandStatement) gana un escalado muy leve (1.02×) además de su relleno deslizante existente.
- **Se conectó `PageReveal`** (cortina de apertura que ya existía en el sistema desde la entrega de animaciones, pero nunca se había usado) en `app/layout.tsx`, enmarcando toda la visita con una entrada cinematográfica. No es un componente cliente, así que no añade JavaScript adicional al bundle.
- No se crearon secciones nuevas, no se modificó el contenido de BrandStatement ni Craftsmanship (solo su coreografía de animación), y no se movió ningún bloque de layout.

## Validación

- Se creó un commit local de respaldo (`d4dcc76`) antes de tocar los componentes principales.
- TypeScript, ESLint, `next build` y `npm run screenshots` verificados sin errores (ESLint detectó y se corrigió una escritura de refs durante el render en `useScrollTracker`, movida a un `useEffect`).
- Se verificó el comportamiento real de scroll con un script Playwright temporal (navegador real, no solo capturas estáticas): opacidad del bloque del Hero ≈ 0.53 a mitad de su propio alto de scroll (el valor esperado por la fórmula es 0.5), sin errores de consola ni de página. El script y sus capturas de depuración se descartaron al terminar, no forman parte del repositorio.
- Se comparó el resultado final contra la línea base capturada antes de empezar: sin regresiones de layout, mejora coherente con el objetivo. No fue necesario restaurar el commit de respaldo.

## Decisiones técnicas

- **Un hook compartido (`useScrollTracker`) en vez de duplicar la plumbing de scroll en cada componente**: `Parallax` y `ScrollFade` necesitan exactamente la misma disciplina (observer, rAF, cleanup, reducir movimiento) pero fórmulas de progreso distintas; centralizarla evita que un futuro tercer efecto scroll-linked reintroduzca los mismos bugs de rendimiento uno por uno.
- **Las actualizaciones de scroll escriben directo a `element.style`, no a estado de React**: disparar un render de React en cada scroll/rAF tick sería exactamente el tipo de costo que el propio sistema de animaciones evita desde su primera entrega (documentado como principio en la sección "Sistema oficial de animaciones RAKU" de este changelog).
- **`ScrollFade` y `Parallax` usan fórmulas de progreso distintas a propósito**: `Parallax` mide qué tan atravesado está el elemento por el viewport (0 en su borde inferior, 1 en el superior) — apropiado para elementos que el usuario ve pasar. `ScrollFade` mide cuánto se ha desplazado la parte superior del propio Hero más allá del techo del viewport — apropiado para un bloque que debe "disolverse" mientras se atraviesa, no mientras pasa de largo. Forzar ambos casos a una sola fórmula habría hecho que uno de los dos se sintiera mal ajustado.
- **La deriva continua de la fotografía es CSS puro, no JavaScript**: es una animación ambiental sin relación con el scroll ni con la posición del usuario, así que un `@keyframes` con `animation-iteration-count: infinite` (como ya usa `hero-scroll-dot`) es la herramienta correcta — cero JavaScript adicional, cero riesgo de jank.
- **Se mantuvo separada la coreografía de entrada del Hero (`hero-fade-in`, CSS por montaje) de los nuevos efectos de scroll**: la razón documentada en la entrega anterior (el Hero es visible de inmediato, no contenido revelado por `IntersectionObserver`) sigue siendo válida; los nuevos efectos se sumaron sin reescribir esa secuencia ya afinada.
- **No se generó GIF**: no hay `ffmpeg` (ni herramienta equivalente) disponible en este entorno para convertir video a GIF. En su lugar se grabó un video corto (`.webm`, grabación nativa de Playwright) de un recorrido de scroll por toda la página.

---

# Nueva sección: FeaturedCollection

## Objetivo

Crear la sección "Featured Collection" inmediatamente después de Craftsmanship, para que el visitante entienda de inmediato qué vende RAKU: cuatro categorías de producto (Sweaters, Scarves, Chullos, Accessories), en una composición editorial inspirada en Loro Piana — sin tarjetas, sin lenguaje de e-commerce, sin grillas típicas.

## Archivos modificados

- components/FeaturedCollection.tsx (nuevo)
- app/page.tsx (se integró la sección debajo de Craftsmanship)
- app/globals.css (corrección de fondo, ver "Bug encontrado y corregido")
- tests/visual/capture.spec.ts (se endureció la rutina de scroll, ver "Bug encontrado y corregido")

## Cambios realizados

- **Composición en zigzag, no en grilla**: cada una de las cuatro categorías es un bloque de dos columnas (fotografía grande + copy) que alterna de lado en cada fila — imagen a la izquierda en Sweaters y Chullos, a la derecha en Scarves y Accessories — leyéndose como un spread de revista, no como un catálogo.
- **Fotografías grandes (placeholder por ahora)**: cada imagen usa una proporción `4:5`, ocupando toda su columna — deliberadamente más grande que el placeholder ya usado en Craftsmanship (`3:4`), para que esta sección se sienta como el punto fotográfico más importante de la página.
- **Cada bloque tiene numeración editorial discreta** ("01"–"04") en vez de un ícono o etiqueta de categoría, reforzando la lectura de catálogo editorial.
- **Título y párrafo con el mismo lenguaje de revelado que el resto del sitio**: nombre de producto en `fade-up` grande y deliberado, descripción en `fade-in` suave — la misma distinción título/párrafo establecida en BrandStatement y Craftsmanship, aplicada aquí también.
- **Parallax sutil únicamente en las fotografías** (`Parallax` del sistema de animaciones, la misma pieza usada en Craftsmanship), no en el texto — es donde aporta valor real: el usuario pasa varios segundos de scroll frente a cada imagen grande, tiempo suficiente para notar el movimiento.
- **CTA discreto por bloque** ("Explore Sweaters", etc.): un enlace de texto con subrayado animado y un desplazamiento de 4px al pasar el cursor — el mismo lenguaje de microinteracción ya usado en el CTA del Hero, no un botón.
- No se instaló ninguna librería nueva; todo el movimiento usa exclusivamente `Reveal` y `Parallax` de `lib/animations`.

## Bug encontrado y corregido — el reset de CSS anulaba el padding de `Container` en toda la página

Al revisar las capturas de esta sección apareció un defecto visible: la línea de cierre "Handwoven in Peru." (Craftsmanship) tocaba literalmente el encabezado "Featured Collection", sin ningún espacio entre ambos. Medido en el navegador real, el padding de `Container` (`py-32`, `px-16 lg:px-24 xl:px-32`) se calculaba en **0px** en toda la página.

La causa: el reset `*, *::before, *::after { margin:0; padding:0; }` en `app/globals.css` estaba escrito **fuera de cualquier `@layer`**. Tailwind v4 (`@import "tailwindcss"`) coloca sus propias utilidades dentro de `@layer theme, base, components, utilities`, y por la especificación de CSS Cascade Layers, **cualquier regla sin layer gana automáticamente sobre cualquier regla dentro de un layer**, sin importar especificidad. Ese reset llevaba anulando en silencio el `padding`/`margin` de Tailwind en todo el sitio desde el principio del proyecto — Hero y Navbar no lo sufrían porque ya usaban `!important` explícito en sus clases de espaciado (por una razón entonces desconocida, documentada ahora), pero `Container`, `BrandStatement` y `Craftsmanship` nunca tuvieron el padding que su código pedía.

**Corrección de raíz**: se envolvió el reset en `@layer base { ... }` en `app/globals.css`, en vez de seguir parcheando cada componente con `!important`. Con esto, el orden natural de capas de Tailwind vuelve a funcionar: las utilidades (capa `utilities`) ganan sobre el reset (capa `base`) sin necesidad de `!important` en ningún lado. Efecto inmediato: `BrandStatement` y `Craftsmanship` ahora tienen, por primera vez, el aire real que su código siempre pidió — un cambio puramente correctivo, no de diseño, y coherente con el propio objetivo de esta entrega ("muchísimo aire").

## Bug encontrado y corregido — el script de capturas subestimaba la altura de la página

Al crecer la altura total de la página (por el fix de padding y por las cuatro fotografías grandes de esta sección), el bloque "Accessories" apareció con opacidad 0 en la captura final — invisible, aunque ocupando su espacio en el layout. La causa: `tests/visual/capture.spec.ts` medía `document.body.scrollHeight` **una sola vez** al iniciar su rutina de scroll; con una página más alta que antes, esa medición tomada demasiado temprano se quedó corta y el recorrido automático se detuvo antes de llegar al final, dejando el último bloque sin disparar su animación de entrada (`IntersectionObserver`) antes de la captura.

**Corrección**: el script ahora relee `document.body.scrollHeight` en cada iteración del bucle (en vez de una sola vez) y agrega un `scrollTo` explícito al final como red de seguridad. No es un bug de producto — en una sesión real de scroll continuo esto no ocurriría — pero sí hacía que las capturas automáticas del propio proyecto fueran poco confiables, así que se corrigió como parte de esta entrega.

## Validación

- Se creó un commit local de respaldo (`14a2253`) antes de tocar componentes principales.
- TypeScript, ESLint, `next build` y `npm run screenshots` verificados sin errores.
- Se verificaron con mediciones reales en navegador (`getBoundingClientRect`/`getComputedStyle` vía Playwright, script temporal descartado al terminar) tanto el bug del padding (0px → 128px tras el fix) como el bug del script de capturas (los cuatro bloques quedan con opacidad 1 tras el fix).
- Se revisaron las tres capturas (Desktop, Tablet, Mobile) verificando que las cuatro categorías aparezcan completas y correctamente espaciadas.

## Decisiones técnicas

- **No se creó un componente de "tarjeta de producto" reutilizable en `lib/`**: `ProductRow` vive como una función local dentro de `FeaturedCollection.tsx`, no en el sistema de animaciones ni en un archivo compartido — es contenido específico de una sección, no una pieza reutilizable de infraestructura como sí lo son `Reveal` o `Parallax`.
- **Las fotografías son `4:5` en vez de reutilizar el `3:4` de Craftsmanship**: una proporción propia para esta sección refuerza que es el punto fotográfico central de la página, sin dejar de sentirse parte de la misma familia visual (mismo color de placeholder, mismo tratamiento de aparición).
- **Se corrigió el reset de CSS en vez de agregar `!important` a `FeaturedCollection`**: seguir el patrón previamente usado en Hero/Navbar habría ocultado el síntoma una vez más en un cuarto componente, en lugar de resolver la causa que ya se había identificado y señalado como pendiente en una revisión anterior de este proyecto.

---

# Construcción completa del sitio (piloto privado)

## Objetivo

Dejar de perfeccionar detalles y llenar la web completa con contenido real: las siete secciones pedidas, más un catálogo de once productos, cada uno con su propia página. Hero, Navbar, BrandStatement y Craftsmanship quedaron congelados — no se tocaron salvo lo estrictamente necesario para que el Navbar (que no debía modificarse) siguiera funcionando en las páginas nuevas.

## Archivos nuevos

- lib/products.ts — datos de los 11 productos del catálogo.
- lib/artisans.ts — 5 perfiles de artesanas (biografías temporales, ficticias, a reemplazar más adelante).
- components/VideoSection.tsx
- components/OurFiber.tsx
- components/OurArtisans.tsx
- components/ProcessTimeline.tsx ("How Every Piece Is Made")
- components/QualityStandards.tsx
- components/Catalog.tsx
- components/ProductGallery.tsx (cliente: color y galería de cada producto)
- components/Footer.tsx (no existía ningún Footer en el proyecto)
- app/products/[slug]/page.tsx — página individual de cada producto (`generateStaticParams`, las 11 rutas se generan estáticas en el build)

## Archivos modificados

- app/page.tsx — se agregaron las seis secciones nuevas y el Footer, en orden, después de FeaturedCollection.

## Cambios realizados

- **Video Section**: pantalla completa, inmersiva, tono oscuro y silencioso. No hay metraje real todavía — el bloque está preparado para recibir un `<video autoPlay muted loop playsInline>` más adelante (mismo criterio de "placeholder ahora, foto/video real después" que ya regía las fotografías del sitio). Se marcó explícitamente "Muted" en una esquina para dejar claro que el comportamiento previsto es ambiental, no una reproducción agresiva.
- **Our Fiber**: explica qué es realmente el "baby alpaca" (el grado de fibra, no la edad del animal), su origen en las alturas de Puno, y por qué no necesita tintes. Incluye una fila de tres datos discretos (frecuencia de esquila, finura de la fibra, altitud) en vez de una infografía llamativa.
- **Our Artisans**: presenta a cuatro de las cinco artesanas de `lib/artisans.ts`, con fotografía grande y una cita a modo de biografía — explícitamente temporal, para reemplazar cuando existan las historias reales.
- **How Every Piece Is Made**: timeline vertical de seis pasos (esquila → selección → hilado → color natural → tejido a mano → inspección final), con numeración editorial en vez de íconos.
- **Quality Standards**: cuatro prácticas concretas (inspección a mano, comercio directo pagando ~3x el valor de mercado, 100% baby alpaca sin mezclas, hecho para durar) — deliberadamente **no se inventaron certificaciones** ("GOTS", "Fair Trade Certified", etc.) que la marca no tiene; se describieron prácticas reales en su lugar, no sellos falsos.
- **Catalog**: grilla de los 11 productos (Sweater, Cardigan, Poncho, Cape, Scarf, Gloves, Fingerless Gloves, Chullo, Beanie, Shawl, Accessories), cada uno enlazando a su propia página en `/products/[slug]`.
- **Página de producto**: fotografía principal placeholder con 3 colores (los mismos tonos naturales sin teñir en todo el catálogo: Natural Ivory, Alpaca Stone, Deep Umber — reutilizando la paleta existente, ninguno inventado) que cambian la "fotografía" al hacer clic, galería adicional, macro-textura, descripción, material, proceso, tiempo aproximado de tejido, y la historia de la artesana que la tejió (vinculada desde `lib/artisans.ts`). Precio fijo en **$0.00** en las once páginas, tal como se pidió explícitamente.
- **Footer**: nuevo, aparece en el home y en cada página de producto — logo, línea de marca, enlaces, año automático.
- No se modificó ni Hero, ni Navbar, ni BrandStatement, ni Craftsmanship.

## Bug evitado antes de llegar a pantalla — `Stagger` dentro de una grilla

Al construir los tres datos de "Our Fiber" y las cuatro prácticas de "Quality Standards" casi repetí un bug ya documentado en este changelog: `Stagger` no renderiza un elemento propio (usa un Fragment), así que sus hijos se convierten en hijos directos de lo que sea que lo rodee. En ambos casos corregí la clase `grid grid-cols-*` para que viviera en un `<div>` envolvente y no en el propio `<Stagger>` (donde no tiene ningún efecto útil), antes de generar ninguna captura — se detectó revisando el propio código, no visualmente.

## Decisión consciente — el contraste del Navbar sobre fondos oscuros

Al construir la banda oscura de título de cada página de producto (y el fondo oscuro de Video Section), medí en el navegador el color real del texto del Navbar en distintas posiciones de scroll sobre el propio Hero: a partir de 80px de scroll, el texto pasa a color carbón (`#1B1A18`) **sin importar qué haya detrás** — ya ocurre hoy, sin que yo lo haya tocado, con el propio Hero (el texto es parcialmente difícil de leer sobre la fotografía a partir de ese punto, algo visible en una captura de esa zona pero fácil de no notar durante un scroll real y continuo).

Como el Navbar quedó explícitamente congelado, no podía corregir esa lógica. En su lugar, usé un tono café oscuro cálido (`#4D3A2E`, ya existente en la paleta) en vez de negro/carbón puro para Video Section y para la banda de título de cada producto — así el texto carbón del Navbar tiene al menos una diferencia real de luminosidad contra la que leer, en vez de fundirse en un color idéntico. No es una solución perfecta (seguirá costando algo de lectura en el tramo intermedio de scroll, igual que ya pasa hoy sobre el Hero), pero evita que sea *peor* que el estado actual del sitio.

## Validación

- Se creó un commit local de respaldo (`a147f80`) antes de empezar.
- TypeScript, ESLint y `next build` verificados sin errores — el build generó estáticamente las 11 páginas de producto (`/products/sweater`, `/products/cardigan`, ... `+8 more paths`).
- Se probó en navegador real (Playwright, scripts temporales descartados al terminar): el selector de color de una página de producto cambia la fotografía principal correctamente; una ruta de producto inexistente (`/products/does-not-exist`) muestra la página 404 esperada; no se registró ningún error de consola real (solo el 404 de red, esperado).
- `npm run screenshots`: 3/3 capturas generadas, con las once secciones del home y el catálogo completo verificados visualmente.

## Decisiones técnicas

- **Un solo `app/products/[slug]/page.tsx` dirigido por datos, no 11 archivos**: `generateStaticParams` recorre `lib/products.ts`, así que agregar un doceavo producto en el futuro es una entrada de datos, no una página nueva.
- **La banda de título de cada producto es un bloque de color plano, no una foto**: reutilizar el tratamiento del Hero (imagen + overlay) habría sido, en la práctica, rediseñar/reimplementar ese mismo lenguaje visual en otra parte — se optó por un patrón distinto y más simple (una "portada" tipográfica oscura), coherente con la instrucción de no tocar ni redecorar el Hero.
- **Colores del producto = paleta de fibra natural, no colores de moda inventados**: los tres tonos (Ivory, Stone, Umber) son los mismos que ya existían en `globals.css`, y a la vez refuerzan el propio contenido de "Our Fiber" (la alpaca casi no necesita tinte). Ningún color nuevo entró al proyecto.
- **`ProductGallery` es el único componente cliente nuevo**: el cambio de color al hacer clic necesita estado de React; el resto de cada página de producto (título, specs, historia de la artesana) se quedó como Server Component, siguiendo el mismo criterio ya documentado para `Reveal`/`Stagger` en la entrega original del sistema de animaciones.
- **Las biografías de las artesanas son explícitamente ficticias**, como autorizó el pedido — se escribieron para sonar específicas y humanas (no genéricas) precisamente para que sea fácil notar y reemplazar cada una cuando existan las historias reales, en vez de dejar un texto tan vago que nadie recuerde que hay que cambiarlo.
- **No se generó GIF** (mismo motivo que en la entrega anterior: no hay `ffmpeg` disponible en este entorno). Se entregó un video corto (`.webm`, grabación nativa de Playwright) con un recorrido de scroll por todo el sitio, del Hero al Footer.

---

# Etapa 2: dirección de arte completa — fotografía y video reales

## Objetivo

Reemplazar la mayor cantidad posible de contenido de relleno por los recursos visuales reales entregados por la marca (`imagenes-raku`: 38 fotografías + 1 video), analizando, clasificando y conectando cada archivo con el producto, la artesana o la sección correcta — sin indicación manual de dónde va cada imagen. Hero, Navbar, BrandStatement y Craftsmanship permanecieron congelados.

## Análisis previo (antes de tocar ningún archivo)

Se generaron miniaturas de las 38 imágenes para revisarlas una por una (los originales pesan hasta 34MB cada una) y se clasificaron por contenido real, no por nombre de archivo (todos son hashes opacos tipo `hf_2026...`):

- **9 fotografías de artesanas/proceso**: 5 retratos individuales distintos + 2 tomas de una foto grupal (7 tejedoras) + 2 tomas de una misma artesana hilando al aire libre.
- **18 fotografías de producto** (estudio, fondo crema, flotando): 3 sweaters (marfil, café/cuello alto, rosa), 1 cardigan, 1 poncho, 2 bufandas (tostado, óxido), 1 par de guantes, 1 par de guantes sin dedos, 2 gorros/beanies (camel, gris) — con variantes/ángulos alternativos de varias.
- **9 fotografías de modelo** (retrato, mismos productos puestos).
- **2 fotografías de macro-textura** de tejido.
- **1 video** (1280×720, 8 segundos): alpacas pastando en la puna, con nevados al fondo.
- Ningún archivo correspondía a un logo nuevo (el logo actual, `logo-raku.png`, ya existente en el proyecto, se mantuvo).

**Once tipos de prenda existen en el catálogo; la fotografía real solo cubría siete**: Sweater, Cardigan, Poncho, Scarf, Gloves, Fingerless Gloves y Beanie. **Cape, Chullo, Shawl y Accessories no tienen ninguna fotografía real entre los 38 archivos** — ninguna imagen entregada muestra un chullo (gorro con orejeras), un shawl (manto ancho distinto de la bufanda/poncho) ni un ítem de "accesorios" genérico, y solo existía una prenda con silueta de manto/capa, asignada a Poncho por ser la más fiel al original andino. Estas cuatro fichas se mantienen con el mismo bloque de color plano ya usado antes (nunca una foto inventada) y con un aviso explícito en su página de producto.

Se descartó deliberadamente una fotografía (modelo femenino, sweater marfil + bufanda) por tener un texto tipo marca de agua ilegible/deformado ("Pare.Maoue", "II SCLIA J") generado junto con la imagen — se usó en su lugar la otra toma casi idéntica de la misma sesión, sin ese defecto.

## Organización de archivos

- `public/images/artisans/` — 5 retratos + 1 foto grupal.
- `public/images/fiber/` — 1 foto de hilado + 2 macro-texturas.
- `public/images/products/<slug>/` — foto principal y foto de modelo por color, para cada uno de los 7 productos con fotografía real.
- `public/videos/alpacas-highlands.mp4` — el video, sin recomprimir (ver nota de validación).
- Todas las imágenes se redimensionaron (máx. 1200–1600px de lado largo) y se convirtieron a JPEG calidad 88 antes de copiarlas — los 34 archivos ocupan en total 37MB en vez de los cientos de MB que habrían pesado los PNG originales sin comprimir. Ninguna ruta existente se rompió: `hero-raku.png` y `logo-raku.png` no se movieron ni renombraron.

## Cambios realizados

- **`lib/products.ts` reestructurado por completo**: cada color ahora es un objeto con foto principal, foto de modelo y galería opcional (antes era solo un hex). Se agregaron los campos pedidos — `characteristics`, `benefits`, `knitStyle`, `texture`, `warmthLevel`, `feel` — con contenido específico investigado por tipo de prenda (por ejemplo, los guantes sin dedos mencionan su franja de patrón fair-isle y por qué se dejan los dedos libres; el poncho explica su construcción de una sola pieza sin costuras de hombro). Se agregó `hasPhotography` por producto.
- **`lib/artisans.ts`** ahora incluye `photo` (ruta real) y `specialty`, como pedía el brief.
- **`ProductGallery`** (el componente cliente con el selector de color) ahora muestra la fotografía real de cada color y la cambia al hacer clic; cuando el producto no tiene fotografía (`hasPhotography: false`), muestra el color real como bloque plano y lo dice explícitamente en pantalla, en vez de simular una foto que no existe.
- **Textura macro por producto**: en vez de fotografiar una macro dedicada para cada uno de los 7 productos con foto, se usa la misma fotografía real del producto en un recorte ampliado (CSS `background-size`) — una técnica estándar y honesta cuando no existe una toma macro dedicada para cada color, en vez de inventar una imagen nueva.
- **`OurArtisans`** ahora muestra la fotografía grupal como banner y la fotografía real de cada una de las 4 artesanas destacadas (antes, bloques de color).
- **`OurFiber`** ahora usa la fotografía real de hilado a mano y las dos macro-texturas reales (antes, un bloque de color).
- **`VideoSection`** ahora reproduce el video real de alpacas (`autoplay muted loop playsInline`, sin controles ni sonido) en vez del bloque oscuro de marcador de posición.
- **`FeaturedCollection`** (no estaba en la lista de secciones congeladas) también se actualizó: Sweaters y Scarves muestran su fotografía real; Chullos y Accessories mantienen el bloque de color, ya que tampoco tienen fotografía. Cada bloque ahora enlaza a su página de producto real.
- **`Catalog`** muestra la fotografía principal real de cada producto que la tiene; los 4 sin fotografía muestran su color real sin pretender ser una foto.
- Página de producto: se agregaron las secciones "Characteristics" y "Benefits", y la ficha del artesano ahora usa su fotografía real más su especialidad, comunidad y región.
- No se modificó Hero, Navbar, BrandStatement ni Craftsmanship.

## Validación

- Se creó un commit local de respaldo (`a9dbcd8`) antes de tocar cualquier archivo.
- TypeScript, ESLint y `next build` verificados sin errores — las 11 páginas de producto se generan estáticamente, incluidas las 4 sin fotografía.
- Se verificó en navegador real (Playwright, scripts temporales descartados al terminar): el video carga correctamente (1280×720, ~8s, sin errores), el selector de color de Sweater cambia la fotografía principal al instante, y la página de Cape (sin fotografía) muestra el aviso de "fotografía en progreso" en vez de fallar o mostrar una imagen incorrecta.
- Se revisó visualmente la captura completa de escritorio, sección por sección, confirmando que cada fotografía aparece en el lugar correcto y que ninguna imagen se repite entre secciones.
- **Nota sobre el video**: no hay `ffmpeg` disponible en este entorno para comprimirlo, así que `alpacas-highlands.mp4` se copió tal cual (~15MB). Es aceptable para esta página piloto privada, pero antes de producción conviene comprimirlo (H.264/VP9 a un bitrate menor) con una herramienta externa.

## Decisiones técnicas

- **Nunca se inventó una fotografía donde no existía una real**: para Cape, Chullo, Shawl y Accessories se mantuvo el mismo bloque de color plano ya usado en la entrega anterior, ahora con un aviso explícito en la página de producto. La alternativa — reutilizar la foto del poncho para la capa, o la de un gorro liso para el chullo — habría sido exactamente la "fotografía mal ubicada" que el pedido pidió evitar.
- **Los 3 colores de "Sweater" corresponden a 3 prendas fotografiadas con textura y cuello distintos** (cable marfil, cuello alto acanalado café, punto texturizado rosa) en vez de forzar una sola prenda en 3 tintes. Dado que la marca insiste en que "ninguna prenda es exactamente igual a otra" (tejido 100% a mano), esta variación entre colores refuerza el propio mensaje de la marca en vez de contradecirlo.
- **Cada fotografía se usó una sola vez en todo el sitio**: se descartaron intencionalmente las tomas casi duplicadas (por ejemplo, la segunda foto del grupo de artesanas, o la segunda toma de la artesana hilando al aire libre) en vez de repetirlas en dos secciones distintas.
- **La atribución de artesana por producto no cambió respecto a la entrega anterior**: no hay forma de verificar qué artesana ficticia "debería" corresponder a qué fotografía real, así que se mantuvo el emparejamiento 1 a 1 ya existente (5 artesanas, 5 fotos distintas) en vez de inventar una nueva asignación sin base real.
