const spreadsheet = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
const relationships = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const packageRelationships = "http://schemas.openxmlformats.org/package/2006/relationships";
const spreadsheetType = "application/vnd.openxmlformats-officedocument.spreadsheetml";
const xml = '<?xml version="1.0" encoding="UTF-8"?>';
const utf8 = new TextEncoder();
const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
  for (let bit = 0; bit < 8; bit++) {
    value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0);
  }
  return value;
});

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 0xff];
  return (crc ^ 0xffffffff) >>> 0;
}

function zip(parts) {
  const entries = Object.entries(parts);
  const files = [];
  const directory = [];
  let offset = 0;
  let directorySize = 0;
  for (const [path, content] of entries) {
    const name = utf8.encode(path);
    const data = utf8.encode(xml + content);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(12, 0x21, true); // 1980-01-01 theo định dạng ngày DOS.
    local.setUint32(14, crc32(data), true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, name.length, true);
    files.push(local.buffer, name, data);

    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    // Phiên bản cần thiết, thời gian, CRC, kích thước và độ dài tên phải khớp header cục bộ.
    new Uint8Array(central.buffer).set(new Uint8Array(local.buffer, 4), 6);
    central.setUint32(42, offset, true);
    directory.push(central.buffer, name);
    offset += local.byteLength + name.length + data.length;
    directorySize += central.byteLength + name.length;
  }

  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...files, ...directory, end.buffer], { type: `${spreadsheetType}.sheet` });
}

const xmlEntities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "\r": "&#13;" };
const escapeXml = (value) => value.replace(/[&<>"\r]/g, (character) => xmlEntities[character]);
// Excel cần mã hóa các ký tự điều khiển bị cấm trong XML theo dạng _xHHHH_.
// eslint-disable-next-line no-control-regex
const invalidXmlCharacters = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g;
function xmlText(value) {
  return escapeXml(
    value
      .replace(/_x[\da-f]{4}_/gi, (literal) => `_x005F_${literal.slice(1)}`)
      .replace(invalidXmlCharacters, (character) => `_x${character.charCodeAt(0).toString(16).padStart(4, "0")}_`),
  );
}

function columnLetter(index) {
  let result = "";
  for (let number = index + 1; number > 0; number = Math.floor((number - 1) / 26)) {
    result = String.fromCharCode(65 + ((number - 1) % 26)) + result;
  }
  return result;
}

const styles = `<styleSheet xmlns="${spreadsheet}">
  <fonts count="2"><font><sz val="11"/><name val="Calibri"/></font>
    <font><u/><sz val="11"/><color rgb="FF2453A7"/><name val="Calibri"/></font></fonts>
  <fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>
  <borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

export function createXlsx(sheet, columns, rows) {
  const letters = columns.map((_, index) => columnLetter(index));
  const widths = columns.map(() => 12);
  const hyperlinkIds = new Map();
  const hyperlinks = [];
  const sheetRows = [columns, ...rows]
    .map((row, index) => {
      const number = index + 1;
      const cells = row
        .map((value, column) => {
          const address = `${letters[column]}${number}`;
          const text = String(value);
          widths[column] = Math.min(52, Math.max(widths[column], text.length + 2));
          const linked = /^https?:\/\/\S+$/i.test(text);
          if (linked) {
            const id = hyperlinkIds.get(text) ?? `rId${hyperlinkIds.size + 1}`;
            hyperlinkIds.set(text, id);
            hyperlinks.push(`<hyperlink ref="${address}" r:id="${id}"/>`);
          }
          return `<c r="${address}" t="inlineStr"${linked ? ' s="1"' : ""}><is><t xml:space="preserve">${xmlText(text)}</t></is></c>`;
        })
        .join("");
      return `<row r="${number}">${cells}</row>`;
    })
    .join("");
  const sizes = widths
    .map((width, index) => `<col min="${index + 1}" max="${index + 1}" width="${width}" customWidth="1"/>`)
    .join("");
  const parts = {
    "[Content_Types].xml": `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
      <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
      <Default Extension="xml" ContentType="application/xml"/>
      <Override PartName="/xl/workbook.xml" ContentType="${spreadsheetType}.sheet.main+xml"/>
      <Override PartName="/xl/worksheets/sheet1.xml" ContentType="${spreadsheetType}.worksheet+xml"/>
      <Override PartName="/xl/styles.xml" ContentType="${spreadsheetType}.styles+xml"/>
    </Types>`,
    "_rels/.rels": `<Relationships xmlns="${packageRelationships}"><Relationship Id="rId1" Type="${relationships}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    "xl/workbook.xml": `<workbook xmlns="${spreadsheet}" xmlns:r="${relationships}"><sheets><sheet name="${xmlText(sheet)}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
    "xl/_rels/workbook.xml.rels": `<Relationships xmlns="${packageRelationships}">
      <Relationship Id="rId1" Type="${relationships}/worksheet" Target="worksheets/sheet1.xml"/>
      <Relationship Id="rId2" Type="${relationships}/styles" Target="styles.xml"/>
    </Relationships>`,
    "xl/styles.xml": styles,
    "xl/worksheets/sheet1.xml": `<worksheet xmlns="${spreadsheet}" xmlns:r="${relationships}"><cols>${sizes}</cols><sheetData>${sheetRows}</sheetData>${hyperlinks.length ? `<hyperlinks>${hyperlinks.join("")}</hyperlinks>` : ""}</worksheet>`,
  };
  if (hyperlinks.length) {
    const targets = Array.from(
      hyperlinkIds,
      ([url, id]) =>
        `<Relationship Id="${id}" Type="${relationships}/hyperlink" Target="${escapeXml(url)}" TargetMode="External"/>`,
    ).join("");
    parts["xl/worksheets/_rels/sheet1.xml.rels"] =
      `<Relationships xmlns="${packageRelationships}">${targets}</Relationships>`;
  }
  return zip(parts);
}
