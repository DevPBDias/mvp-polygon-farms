import html2canvas from "html2canvas";

export async function exportMapAsImage(
  element: HTMLElement
) {
  const canvas =
    await html2canvas(
      element
    );

  const url =
    canvas.toDataURL(
      "image/png"
    );

  const link =
    document.createElement("a");

  link.href = url;

  link.download =
    "fazenda.png";

  link.click();
}