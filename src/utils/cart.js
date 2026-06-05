const CART_STORAGE_KEY = "cartItems";

const parseJson = (rawValue, fallbackValue) => {
  try {
    return JSON.parse(rawValue);
  } catch {
    return fallbackValue;
  }
};

const dispatchCartEvent = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("cart-updated"));
  }
};

const normalizeToken = (token) => {
  if (typeof token !== "string") {
    return "";
  }

  const trimmed = token.trim();
  if (!trimmed || trimmed === "null" || trimmed === "undefined") {
    return "";
  }

  return trimmed;
};

export const isLoggedIn = () => {
  const token = normalizeToken(localStorage.getItem("token"));
  return Boolean(token);
};

export const getCartItems = () => {
  const storedItems = localStorage.getItem(CART_STORAGE_KEY);
  const parsed = parseJson(storedItems, []);

  return Array.isArray(parsed) ? parsed : [];
};

export const addCourseToCart = (course) => {
  if (!course) {
    return getCartItems();
  }

  const courseId = course.id ?? course.courseId ?? course._id;
  if (courseId === undefined || courseId === null) {
    return getCartItems();
  }

  const normalizedCourse = {
    id: Number(courseId),
    title: course.title ?? "",
    price: Number(course.price ?? 0),
    imagepath: course.imagePath ?? course.imagepath ?? course.image_path ?? "",
    duration: course.duration ?? "",
    lessons: course.lessons ?? "",
    students: course.students ?? "",
    level: course.level ?? "",
  };

  const existingItems = getCartItems();
  const withoutDuplicate = existingItems.filter(
    (item) => Number(item.id) !== Number(normalizedCourse.id),
  );
  const updatedItems = [normalizedCourse, ...withoutDuplicate];

  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedItems));
  dispatchCartEvent();
  return updatedItems;
};

export const removeCourseFromCart = (courseId) => {
  const updatedItems = getCartItems().filter(
    (item) => Number(item.id) !== Number(courseId),
  );
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedItems));
  dispatchCartEvent();
  return updatedItems;
};

export const clearCart = () => {
  localStorage.removeItem(CART_STORAGE_KEY);
  dispatchCartEvent();
};
