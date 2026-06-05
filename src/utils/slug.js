const stripDiacritics = (value) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export const toSlug = (value) => {
  const text = String(value ?? "").trim().toLowerCase();
  if (!text) {
    return "";
  }

  return stripDiacritics(text)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export const normalizeSlugParam = (param) =>
  decodeURIComponent(String(param ?? "")).trim().toLowerCase();

export const isNumericSlug = (slug) => /^\d+$/.test(String(slug ?? ""));
