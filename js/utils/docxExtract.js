/**
 * 从 Word（.docx）提取纯文本，供教科书解析使用
 * .docx 为 ZIP + XML，无 OCR，文本准确
 */

export async function extractTextFromDocx(file) {
  const JSZip = window.JSZip;
  if (!JSZip) throw new Error("请刷新页面后重试（Word 解析库未加载）");
  const arrayBuffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(arrayBuffer);
  const docXml = zip.file("word/document.xml");
  if (!docXml) throw new Error("不是有效的 Word 文档（缺少 document.xml）");
  const xml = await docXml.async("string");
  const text = extractTextFromDocXml(xml);
  return text;
}

/** 从 document.xml 中提取纯文本（保留段落换行） */
function extractTextFromDocXml(xml) {
  const out = [];
  const paragraphRegex = /<w:p\b[^>]*>([\s\S]*?)<\/w:p>/gi;
  const textRegex = /<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>/gi;
  let pMatch;
  while ((pMatch = paragraphRegex.exec(xml)) !== null) {
    const paraContent = pMatch[1];
    const parts = [];
    let tMatch;
    textRegex.lastIndex = 0;
    while ((tMatch = textRegex.exec(paraContent)) !== null) {
      parts.push(decodeXmlEntities(tMatch[1]));
    }
    out.push(parts.join(""));
  }
  return out.join("\n");
}

function decodeXmlEntities(str) {
  if (!str) return "";
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(parseInt(code, 10)));
}

/** 检测是否为 Word 文档 */
export function isDocxFile(file) {
  if (!file || !file.name) return false;
  if (file.name.toLowerCase().endsWith(".docx")) return true;
  const type = file.type || "";
  return type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
}
