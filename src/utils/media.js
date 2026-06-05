const configuredMediaOrigin = (
  import.meta.env.VITE_MEDIA_BASE_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  ""
).trim();

const mediaOrigin = configuredMediaOrigin
  ? configuredMediaOrigin.replace(/\/+$/, "")
  : "";

export const buildMediaUrl = (pathOrUrl) => {
  if (typeof pathOrUrl !== "string") {
    return undefined;
  }

  const trimmed = pathOrUrl.trim();
  if (!trimmed) {
    return undefined;
  }

  const slashNormalized = trimmed.replace(/\\/g, "/");

  if (
    /^(?:https?:)?\/\//i.test(slashNormalized) ||
    slashNormalized.startsWith("data:") ||
    slashNormalized.startsWith("blob:")
  ) {
    return slashNormalized;
  }

  const normalizedPath = slashNormalized.startsWith("/")
    ? slashNormalized
    : `/${slashNormalized}`;

  if (import.meta.env.DEV && normalizedPath.startsWith("/uploads/")) {
    return normalizedPath;
  }

  if (!mediaOrigin) {
    return normalizedPath;
  }

  return `${mediaOrigin}${normalizedPath}`;
};
