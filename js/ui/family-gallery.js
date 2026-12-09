// BAYONA — Galería accesible para atletas y familias.
// Reutiliza el catálogo existente; no descarga ni republica sus vídeos.
import { FAMILY_VIDEO_CATEGORIES, familyVideoPage } from "../family-video-catalog.js";
import { t } from "../i18n.js";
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
  root.setAttribute("aria-label", t("family.gallery.aria"));

  const hero = node("header", "family-video-hero");
  hero.append(
    node("span", "family-video-eyebrow", t("family.gallery.eyebrow")),
    node("h2", "", t("family.gallery.title")),
    node("p", "", t("family.gallery.intro"))
  );
  const heroActions = node("div", "family-video-hero-actions");
  heroActions.append(action(t("family.gallery.advanced"), "family-video-outline", () => {
    disposeProplayerPreviews(cards);
    onAdvanced?.();
  }));
  hero.append(heroActions);
  root.append(hero);

  const filters = node("div", "family-video-toolbar");
  const searchLabel = node("label", "family-video-label", t("family.gallery.searchLabel"));
  const search = node("input", "family-video-search");
  search.id = "family-video-search";
  search.type = "search";
  search.autocomplete = "off";
  search.placeholder = t("family.gallery.searchPlaceholder");
  search.setAttribute("aria-label", t("family.gallery.searchAria"));
  searchLabel.htmlFor = search.id;
  const searchField = node("div", "family-video-search-wrap");
  searchField.append(searchLabel, search);
  filters.append(searchField);

  const categories = node("div", "family-video-categories");
  categories.setAttribute("role", "group");
  categories.setAttribute("aria-label", t("family.gallery.categoryAria"));
  let category = "todos";
  let page = 1;
  for (const choice of FAMILY_VIDEO_CATEGORIES) {
    const button = action(t(choice.labelKey), "family-video-category", () => {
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
  pagination.setAttribute("aria-label", t("family.gallery.paginationAria"));
  const prev = action(t("family.gallery.prev"), "family-video-page-btn", () => {
    page = Math.max(1, page - 1);
    draw();
    summary.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  const position = node("span", "family-video-position");
  const next = action(t("family.gallery.next"), "family-video-page-btn", () => {
    page += 1;
    draw();
    summary.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  pagination.append(prev, position, next);
  root.append(pagination);
  root.append(node("p", "family-video-disclaimer",
    t("family.gallery.disclaimer")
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
      ? t("family.gallery.count", { count: result.total.toLocaleString("es-ES") })
      : t("family.gallery.emptySummary");
    position.textContent = t("family.gallery.page", { page: result.page, pages: result.pages });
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
        media.append(node("span", "family-video-fallback", t("family.gallery.previewUnavailable")));
      }
      const info = node("div", "family-video-details");
      info.append(
        node("span", "family-video-type", record.tipo || t("family.gallery.exerciseFallback")),
        node("h3", "", record.nombre || t("family.gallery.movementFallback")),
        node("p", "", record.grupo_muscular || t("family.gallery.general"))
      );
      const play = action(t("family.gallery.watch"), "family-video-watch", () => onPlay?.(record));
      play.setAttribute("aria-label", t("family.gallery.watchAria", { name: record.nombre || t("family.gallery.exerciseFallback") }));
      info.append(play);
      card.append(media, info);
      cards.append(card);
    }
    if (!result.entries.length) {
      cards.append(node("p", "family-video-empty", t("family.gallery.noMatches")));
    }
  }

  search.addEventListener("input", () => {
    page = 1;
    draw();
  });
  syncCategories();
  body.replaceChildren(root);
  draw();
  return root;
}
