import moment from "moment";
import * as htmlToImage from "html-to-image";
import jsPDF from "jspdf";

export type CaptureOptions = {
  /** Elemento a capturar (debe ser un HTMLElement). */
  element: HTMLElement;
  /** Nombre base para el archivo (sin extensión). */
  fileNameBase: string;
  /** Callback para activar/desactivar loading (opcional). */
  setLoading?: (loading: boolean) => void;
  /** Tiempo extra de espera tras insertar el nodo en ms (default: 200). */
  renderDelayMs?: number;
  /** Tiempo de espera antes de capturar para que cierren popups, etc (default: 300). */
  initialDelayMs?: number;
  /** ¿Descargar como PDF en vez de PNG? */
  asPdf?: boolean;
};

/**
 * Clona un nodo, elimina atributos data-popper-placement,
 * lo inserta en un contenedor oculto, genera un JPEG y fuerza la descarga.
 */
export async function captureAndDownload({
  element,
  fileNameBase,
  setLoading,
  renderDelayMs = 200,
  initialDelayMs = 300,
  asPdf = false
}: CaptureOptions): Promise<void> {
  // Esperar cierres de popups, animaciones, etc.
  await new Promise((r) => setTimeout(r, initialDelayMs));

  // Opcional: activar loading
  setLoading?.(true);

  // Crear contenedor oculto
  const hiddenContainer = document.createElement("div");
  Object.assign(hiddenContainer.style, {
    position: "absolute",
    left: "-9999px",
    top: "0",
    zIndex: "-1",
    width: "auto",
    maxWidth: "none"
  });
  document.body.appendChild(hiddenContainer);

  // Clonar el elemento
  const clone = element.cloneNode(true) as HTMLElement;

  // 1) Eliminar data-popper-placement
  removePopper(clone);

  // 2) Ajustar leyendas de ApexCharts
  clone
    .querySelectorAll<HTMLElement>(".apexcharts-legend")
    .forEach((legend) => {
      legend.style.height = "auto";
    });

  // Insertar en DOM oculto
  hiddenContainer.appendChild(clone);

  // Esperar a que todo se renderice
  await new Promise((r) => setTimeout(r, renderDelayMs));

  try {
    const dataUrl = await htmlToImage.toJpeg(element, { quality: 1 });

    if (asPdf) {
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "px",
        format: "a4"
      });

      const img = new Image();
      img.src = dataUrl;

      await new Promise((resolve) => {
        img.onload = () => {
          const pdfWidth = pdf.internal.pageSize.getWidth();
          const pdfHeight = pdf.internal.pageSize.getHeight();

          const aspectRatio = img.width / img.height;
          let imgWidth = pdfWidth;
          let imgHeight = imgWidth / aspectRatio;

          if (imgHeight > pdfHeight) {
            imgHeight = pdfHeight;
            imgWidth = imgHeight * aspectRatio;
          }

          const x = (pdfWidth - imgWidth) / 2;
          const y = (pdfHeight - imgHeight) / 2;

          pdf.addImage(dataUrl, "JPEG", x, y, imgWidth, imgHeight);
          pdf.save(`${fileNameBase}_${moment.utc().format("YYYY_MM_DD")}.pdf`);
          resolve(null);
        };
      });
    } else {
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${fileNameBase}_${moment
        .utc()
        .format("YYYY_MM_DD")}.png`;
      link.click();
    }
  } catch (err) {
    console.error("Error generando imagen:", err);
  } finally {
    // Limpiar DOM y loading
    hiddenContainer.remove();
    setLoading?.(false);
  }
}

// Eliminar data-popper-placement de todo el subtree
const removePopper = (el: HTMLElement) => {
  if (el.hasAttribute("data-popper-placement")) {
    el.removeAttribute("data-popper-placement");
  }
  el.querySelectorAll<HTMLElement>("[data-popper-placement]").forEach((c) =>
    c.removeAttribute("data-popper-placement")
  );
};
