/**
 * 使用 PDF.js 从 PDF 文件提取全文，分页 yield 保持 UI 响应
 * 依赖：页面已通过 script 引入 pdf.js，并设置 GlobalWorkerOptions.workerSrc
 */
export function isPdfJsAvailable() {
  return typeof window !== "undefined" && window.pdfjsLib;
}

export async function extractTextFromPdf(file, onProgress) {
  const pdfjsLib = window.pdfjsLib;
  if (!pdfjsLib) throw new Error("PDF.js 未加载，请刷新页面重试");
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;
  const numPages = pdf.numPages;
  const pageTexts = [];
  for (let i = 1; i <= numPages; i++) {
    if (onProgress) onProgress({ page: i, total: numPages, percent: Math.round((i / numPages) * 100) });
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = content.items.map((item) => item.str || "").join(" ");
    pageTexts.push(text);
    await new Promise((r) => setTimeout(r, 0));
  }
  return pageTexts.join("\n\n");
}

/** 检测是否为扫描版（无文字层） */
export async function detectScannedPdf(file) {
  const pdfjsLib = window.pdfjsLib;
  if (!pdfjsLib) return false;
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const page = await pdf.getPage(1);
    const content = await page.getTextContent();
    const hasText = content.items && content.items.length > 0;
    return !hasText;
  } catch {
    return false;
  }
}

/** 获取 PDF 文档对象（供 OCR 等复用） */
export async function getPdfDocument(file) {
  const pdfjsLib = window.pdfjsLib;
  if (!pdfjsLib) throw new Error("PDF.js 未加载");
  const arrayBuffer = await file.arrayBuffer();
  return pdfjsLib.getDocument({ data: arrayBuffer }).promise;
}

/** 将 PDF 某一页渲染到 Canvas，供 OCR 使用（scale 越小越快，1.0～1.2 兼顾速度与识别率） */
export async function renderPdfPageToCanvas(pdf, pageNum, scale = 1.2) {
  const page = await pdf.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext("2d");
  await page.render({ canvasContext: ctx, viewport }).promise;
  return canvas;
}
