# The Human State

## Vista previa privada

Abre `index.html` en un navegador. Conserva todos los archivos juntos. Puedes navegar, abrir un artículo y cambiar de idioma desde la misma página. La vista previa funciona desde tu computadora. Las tipografías web se cargan desde Google Fonts cuando hay conexión y el sitio usa tipografías del sistema en su ausencia.

## Editar la revista

El artículo inaugural está en `first-post.js`, con el original en inglés, la traducción al español y los enlaces del PDF. Para editarlo, actualiza el título (`title`), la entradilla (`summary`) o los párrafos (`body`) en el idioma correspondiente. Las firmas, las secciones y los datos de portada están en `content.js`.

Para agregar un artículo, crea una entrada con un `id` único, una sección existente (`politics`, `history`, `society` o `research`), una firma que exista en `authors` y bloques `en` y `es` con título, entradilla y cuerpo. Cada párrafo va entre comillas y cada subtítulo se representa como `{ heading: 'Subtítulo' }`. Conserva un solo artículo con `featured: true`. Si activas su ilustración con `figure: true`, ambas versiones requieren `caption` y tres `nodes`.

`edition` contiene los menús y el borrador de la página Acerca de. Los colores están al inicio de `style.css`. Los enlaces incluyen el idioma y la página, así que puedes copiarlos o volver a una vista con los botones del navegador.

## GitHub Pages tras aprobar el lanzamiento

1. Revisa el artículo inaugural y cualquier material que quieras difundir públicamente.
2. Crea un repositorio público en GitHub e incorpora estos archivos directamente en su raíz, incluido `.nojekyll`.
3. En **Settings → Pages → Build and deployment**, selecciona **Deploy from a branch**, elige `main` y `/(root)`, y guarda.
4. Abre la dirección que GitHub muestre en Pages. Para un repositorio de proyecto suele tener la forma `https://USUARIO.github.io/REPOSITORIO/`. Revisa ambos idiomas y abre un enlace directo de artículo.

Con GitHub Free esta ruta usa un repositorio público. El sitio puede usar la dirección `github.io` sin comprar un dominio. [Documentación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
