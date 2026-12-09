// BAYONA APP 7.0 — selección segura de referencias de vídeos para familias.
// Las referencias son externas: estar en el catálogo no certifica que un vídeo
// funcione ni concede derechos para republicarlo bajo otra identidad.
const TRUSTED_VIDEO_HOST = "acajakbiebfp9udy.public.blob.vercel-storage.com";

export const FAMILY_VIDEO_CATEGORIES = Object.freeze([
  { id: "todos", labelKey: "family.category.todos" },
  { id: "casa", labelKey: "family.category.casa" },
  { id: "movilidad", labelKey: "family.category.movilidad" },
  { id: "suave", labelKey: "family.category.suave" },
  { id: "fuerza", labelKey: "family.category.fuerza" },
  { id: "cardio", labelKey: "family.category.cardio" },
]);

export function isFamilyVideoReference(record) {
  if (!record || record.estado_media !== "ok" ||
      record.video_disponible_local !== true ||
      typeof record.video_url !== "string") return false;
  try {
    const url = new URL(record.video_url);
    return url.protocol === "https:"
      && url.hostname === TRUSTED_VIDEO_HOST
      && /^\/proplayer\/[a-zA-Z0-9._-]+\.mp4$/.test(url.pathname)
      && !url.search && !url.hash;
  } catch {
    return false;
  }
}

function normal(value) {
  return String(value ?? "").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es").trim();
}

function matchesCategory(record, category) {
  switch (category) {
    case "casa":
      return Array.isArray(record.perfil_resistencia)
        && record.perfil_resistencia.includes("Autocarga");
    case "movilidad": return record.tipo === "Movilidad";
    case "suave":
      return Array.isArray(record.nivel_esfuerzo)
        && record.nivel_esfuerzo.some(level => ["muy suave", "suave", "ligero", "asequible"].includes(normal(level)));
    case "fuerza": return record.tipo === "Fuerza";
    case "cardio": return record.tipo === "Cardio";
    default: return true;
  }
}

export function familyVideoPage(records, { query = "", category = "todos", page = 1, pageSize = 12 } = {}) {
  const cleanCategory = FAMILY_VIDEO_CATEGORIES.some(group => group.id === category) ? category : "todos";
  const term = normal(query);
  const candidates = Array.isArray(records) ? records : [];
  const matches = candidates.filter(record => {
    if (!isFamilyVideoReference(record) || !matchesCategory(record, cleanCategory)) return false;
    if (!term) return true;
    return normal([
      record.nombre, record.tipo, record.grupo_muscular,
      ...(Array.isArray(record.etiquetas) ? record.etiquetas : []),
    ].join(" ")).includes(term);
  });
  const safeSize = Number.isFinite(pageSize) ? Math.min(24, Math.max(1, Math.floor(pageSize))) : 12;
  const pages = Math.max(1, Math.ceil(matches.length / safeSize));
  const safePage = Number.isFinite(page) ? Math.min(pages, Math.max(1, Math.floor(page))) : 1;
  return {
    entries: matches.slice((safePage - 1) * safeSize, safePage * safeSize),
    total: matches.length,
    page: safePage,
    pages,
    category: cleanCategory,
  };
}
