import html2canvas from "html2canvas";

export async function captureMap(element: HTMLDivElement): Promise<string> {
  // OpenLayers maps might have crossOrigin tiles, we need useCORS: true.
  const canvas = await html2canvas(element, {
    useCORS: true,
    allowTaint: false,
    backgroundColor: null,
  });
  
  return canvas.toDataURL("image/png");
}
