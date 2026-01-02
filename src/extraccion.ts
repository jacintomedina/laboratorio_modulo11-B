const extraerImagenes = (html: string): string[] => {
  const patron = /<img[^>]+src=["'](?<linkImagen>[^"']+)["'][^>]*/gm;

  const coincidencias = html.matchAll(patron);

  const imagenes: string[] = [];

  for (const coincidencia of coincidencias) {
    const { linkImagen } = coincidencia.groups as any;
    imagenes.push(linkImagen);
  }

  const listadoLinks = document.getElementById("contenedor-links");
  if (listadoLinks && listadoLinks instanceof HTMLDivElement) {
    if (imagenes.length > 0) {
      listadoLinks.innerHTML = `<strong>Las imágenes encontradas son: </strong><br>
      ${imagenes.join("<br>")}`;
    } else {
      listadoLinks.innerHTML = "No se encontraron imágenes en el texto.";
    }
  }
  return imagenes;
};

document.addEventListener("DOMContentLoaded", () => {
  const botonExtraer = document.getElementById("btn-extraer");

  if (botonExtraer && botonExtraer instanceof HTMLButtonElement) {
    botonExtraer.addEventListener("click", () => {
      const inputExtraer = document.getElementById("input-extraer");
      if (inputExtraer && inputExtraer instanceof HTMLTextAreaElement) {
        const codigo = inputExtraer.value;
        extraerImagenes(codigo);
      }
    });
  }

  const botonLimpiar = document.getElementById("btn-limpiar");

  if (botonLimpiar && botonLimpiar instanceof HTMLButtonElement) {
    botonLimpiar.addEventListener("click", () => {
      const inputExtraer = document.getElementById("input-extraer");

      if (inputExtraer && inputExtraer instanceof HTMLTextAreaElement) {
        const listadoLinks = document.getElementById("contenedor-links");
        if (listadoLinks && listadoLinks instanceof HTMLDivElement) {
          listadoLinks.innerHTML = "";
        }
        inputExtraer.value = "";
      }
    });
  }
});
