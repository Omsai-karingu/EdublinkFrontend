export const getErrorMessage = (error, fallback = "Something went wrong") => {
  const status = error?.response?.status;
  const data = error?.response?.data;

  if (typeof data === "string" && data.trim()) {
    return data;
  }

  if (data?.message) {
    return data.message;
  }

  if (data?.error) {
    return data.error;
  }

  if (status) {
    return `Request failed with status ${status}`;
  }

  return fallback;
};
