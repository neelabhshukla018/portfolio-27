import fs from "node:fs";
import path from "node:path";
import { CERTIFICATE_META, type CertificateItem } from "@/lib/data";

const SUPPORTED_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".avif",
  ".gif",
]);

function formatFilenameToTitle(fileName: string): string {
  const base = path.parse(fileName).name;
  const cleaned = base
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return "Certificate";

  return cleaned
    .split(" ")
    .map((word) => {
      if (word.length <= 4 && word === word.toUpperCase()) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

function buildCertificateItem(fileName: string): CertificateItem {
  const meta = CERTIFICATE_META[fileName];
  const slug = path
    .parse(fileName)
    .name.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    id: slug || fileName,
    fileName,
    src: `/certificates/${encodeURIComponent(fileName)}`,
    title: meta?.title ?? formatFilenameToTitle(fileName),
    issuer: meta?.issuer,
    date: meta?.date,
    category: meta?.category,
    note: meta?.note,
  };
}

function getFallbackCertificates(): CertificateItem[] {
  return Object.keys(CERTIFICATE_META).map(buildCertificateItem);
}

export function getCertificates(): CertificateItem[] {
  const certificatesDir = path.join(process.cwd(), "public", "certificates");

  let entries: fs.Dirent[];
  try {
    if (!fs.existsSync(certificatesDir)) {
      return getFallbackCertificates();
    }
    entries = fs.readdirSync(certificatesDir, { withFileTypes: true });
  } catch {
    return getFallbackCertificates();
  }

  const metaOrder = Object.keys(CERTIFICATE_META);

  const items = entries
    .filter((entry) => {
      if (!entry.isFile()) return false;
      const ext = path.extname(entry.name).toLowerCase();
      return SUPPORTED_EXTENSIONS.has(ext);
    })
    .map((entry) => buildCertificateItem(entry.name));

  if (items.length === 0) {
    return getFallbackCertificates();
  }

  items.sort((a, b) => {
    const idxA = metaOrder.indexOf(a.fileName);
    const idxB = metaOrder.indexOf(b.fileName);

    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.fileName.localeCompare(b.fileName, undefined, { numeric: true });
  });

  return items;
}
