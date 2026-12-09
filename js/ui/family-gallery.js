// BAYONA — Galería accesible para atletas y familias.
// Reutiliza el catálogo existente; no descarga ni republica sus vídeos.
import { FAMILY_VIDEO_CATEGORIES, familyVideoPage } from "../family-video-catalog.js";
import { makeProplayerPreview, disposeProplayerPreviews } from "./proplayer-preview.js";

function node(tag, className = "", text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== undefined) item.textContent = String(text);
  return item;
}

function action(label, className, handler) {
  const button = node("button", className, label);
  button.type = "button";
  button.addEventListener("click", handler);
  return button;
}

export function renderFamilyVideoGallery(body, records, { onPlay, onAdvanced } = {}) {
  const root = node("section", "family-video-gallery");
  root.setAttribute("aria-label", "Galería de vídeos de ejercicios");

  const hero = node("header", "family-video-hero");
  hero.append(
    node("span", "family-video-eyebrow", "BAYONA · TU BIBLIOTECA"),
    node("h2", "", "Ejercicios en vídeo, a tu ritmo"),
    node("p", "", "Busca un movimiento, elige una categoría y abre su demostración. No necesitas usar las herramientas del entrenador.")
  );
  const heroActions = node("div", "family-video-hero-actions");
  heroActions.append(action("Ver biblioteca técnica completa", "family-video-outline", () => {
    disposeProplayerPreviews(cards);
    onAdvanced?.();
  }));
  hero.append(heroActions);
  root.append(hero);

  const filters = node("div", "family-video-toolbar");
  const searchLabel = node("label", "family-video-label", "¿Qué ejercicio quieres encontrar?");
  const search = node("input", "family-video-search");
  search.id = "family-video-search";
  search.type = "search";
  search.autocomplete = "off";
  search.placeholder = "Ej. sentadilla, espalda, movilidad…";
  search.setAttribute("aria-label", "Buscar ejercicio por nombre o músculo");
  searchLabel.htmlFor = search.id;
  const searchField = node("div", "family-video-search-wrap");
  searchField.append(searchLabel, search);
  filters.append(searchField);

  const categories = node("div", "family-video-categories");
  categories.setAttribute("role", "group");
  categories.setAttribute("aria-label", "Filtrar por tipo de entrenamiento");
  let category = "todos";
  let page = 1;
  for (const choice of FAMILY_VIDEO_CATEGORIES) {
    const button = action(choice.label, "family-video-category", () => {
      category = choice.id;
      page = 1;
      syncCategories();
      draw();
    });
    button.dataset.category = choice.id;
    categories.append(button);
  }
  filters.append(categories);
  root.append(filters);

  const summary = node("p", "family-video-summary");
  summary.setAttribute("role", "status");
  summary.setAttribute("aria-live", "polite");
  root.append(summary);

  const cards = node("div", "family-video-grid");
  root.append(cards);
  const pagination = node("nav", "family-video-pagination");
  pagination.setAttribute("aria-label", "Páginas de la galería");
  const prev = action("Anterior", "family-video-page-btn", () => {
    page = Math.max(1, page - 1);
    draw();
    summary.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  const position = node("span", "family-video-position");
  const next = action("Siguiente", "family-video-page-btn", () => {
    page += 1;
    draw();
    summary.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  pagination.append(prev, position, next);
  root.append(pagination);
  root.append(node("p", "family-video-disclaimer",
    "Las demostraciones son referencias del catálogo y requieren conexión. Si un vídeo falla, puedes reintentarlo. Adapta la actividad a tus capacidades y detente ante el dolor."
  ));

  function syncCategories() {
    categories.querySelectorAll("button").forEach(button => {
      const active = button.dataset.category === category;
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("selected", active);
    });
  }

  function draw() {
    const result = familyVideoPage(records, { query: search.value, category, page, pageSize: 12 });
    page = result.page;
    disposeProplayerPreviews(cards);
    cards.replaceChildren();
    summary.textContent = result.total
      ? result.total.toLocaleString("es-ES") + " fichas con referencia de vídeo · elige una para verla"
      : "No se encontraron vídeos con estos filtros. Prueba otro término.";
    position.textContent = "Página " + result.page + " de " + result.pages;
    prev.disabled = result.page <= 1;
    next.disabled = result.page >= result.pages;
    pagination.hidden = result.pages <= 1;

    for (const record of result.entries) {
      const card = node("article", "family-video-card");
      const media = node("div", "family-video-media");
      try {
        media.append(makeProplayerPreview({
          url: record.video_url,
          name: record.nombre,
          openVideo: () => onPlay?.(record),
        }));
      } catch {
        media.append(node("span", "family-video-fallback", "Vista previa no disponible"));
      }
      const info = node("div", "family-video-details");
      info.append(
        node("span", "family-video-type", record.tipo || "Ejercicio"),
        node("h3", "", record.nombre || "Movimiento"),
        node("p", "", record.grupo_muscular || "Entrenamiento general")
      );
      const play = action("Ver vídeo", "family-video-watch", () => onPlay?.(record));
      play.setAttribute("aria-label", "Ver vídeo de " + (record.nombre || "ejercicio"));
      info.append(play);
      card.append(media, info);
      cards.append(card);
    }
    if (!result.entries.length) {
      cards.append(node("p", "family-video-empty", "No hay demostraciones para esta búsqueda."));
    }
  }

  search.addEventListener("input", () => {
    page = 1;
    draw();
  });
  syncCategories();
  body.replaceChildren(root);
  draw();
  search.focus({ preventScroll: true });
  return root;
}
