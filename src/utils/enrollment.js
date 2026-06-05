import api from "../api/axios";

const LOCAL_PURCHASE_KEY = "purchasedCoursesByUser";

const toId = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

const parseJson = (rawValue, fallbackValue) => {
  try {
    return JSON.parse(rawValue);
  } catch {
    return fallbackValue;
  }
};

const uniqueIds = (values) => {
  const seen = new Set();
  const output = [];

  for (const value of values) {
    const id = toId(value);
    if (!id || seen.has(id)) {
      continue;
    }
    seen.add(id);
    output.push(id);
  }

  return output;
};

const readLocalPurchasedMap = () => {
  if (typeof window === "undefined") {
    return {};
  }

  const raw = localStorage.getItem(LOCAL_PURCHASE_KEY);
  const parsed = parseJson(raw, {});
  return parsed && typeof parsed === "object" ? parsed : {};
};

const writeLocalPurchasedMap = (value) => {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(LOCAL_PURCHASE_KEY, JSON.stringify(value));
};

export const getPurchasedCoursesForUser = (rawUserId) => {
  const userId = toId(rawUserId);
  if (!userId) {
    return [];
  }

  const map = readLocalPurchasedMap();
  return uniqueIds(map[String(userId)] || []);
};

export const addPurchasedCoursesForUser = (rawUserId, rawCourseIds = []) => {
  const userId = toId(rawUserId);
  if (!userId) {
    return [];
  }

  const incoming = uniqueIds(rawCourseIds);
  const map = readLocalPurchasedMap();
  const existing = uniqueIds(map[String(userId)] || []);
  const merged = uniqueIds([...existing, ...incoming]);

  map[String(userId)] = merged;
  writeLocalPurchasedMap(map);

  return merged;
};

const mapEnrollment = (item) => ({
  id: toId(item?.id),
  userId: toId(item?.userId ?? item?.user?.id ?? item?.user?.userId ?? item?.user?._id),
  courseId: toId(
    item?.courseId ?? item?.course?.id ?? item?.course?.courseId ?? item?.course?._id,
  ),
  status: typeof item?.status === "string" ? item.status : "",
  enrolledAt: item?.enrolledAt ?? null,
});

const uniqueByCourseId = (items) => {
  const seen = new Set();
  const output = [];

  for (const item of items) {
    const courseId = toId(item?.courseId);
    if (!courseId || seen.has(courseId)) {
      continue;
    }
    seen.add(courseId);
    output.push({ ...item, courseId });
  }

  return output;
};

const fetchFromUserApi = async (userId) => {
  try {
    const res = await api.get(`/api/user/${userId}`);
    const list = Array.isArray(res.data) ? res.data.map(mapEnrollment) : [];
    return uniqueByCourseId(list.filter((entry) => !entry.userId || entry.userId === userId));
  } catch {
    return [];
  }
};

const fetchFromAdminApi = async (userId) => {
  try {
    const res = await api.get("/api/admin/enrollments");
    const list = Array.isArray(res.data) ? res.data.map(mapEnrollment) : [];
    return uniqueByCourseId(list.filter((entry) => entry.userId === userId));
  } catch {
    return [];
  }
};

export const loadMyEnrollmentSummary = async (rawUserId) => {
  const userId = toId(rawUserId);
  if (!userId) {
    return { enrollments: [], courseIds: [], count: 0 };
  }

  const localCourseIds = getPurchasedCoursesForUser(userId);

  const fromUser = await fetchFromUserApi(userId);
  const hasCourseIds = fromUser.some((entry) => Boolean(entry.courseId));
  const source = hasCourseIds ? fromUser : await fetchFromAdminApi(userId);
  const backendEnrollments = uniqueByCourseId(source.filter((entry) => Boolean(entry.courseId)));
  const backendCourseIds = backendEnrollments.map((entry) => Number(entry.courseId));

  const mergedCourseIds = uniqueIds([...backendCourseIds, ...localCourseIds]);
  const existingCourseIdSet = new Set(backendCourseIds);

  const localOnlyEnrollments = mergedCourseIds
    .filter((courseId) => !existingCourseIdSet.has(courseId))
    .map((courseId) => ({
      id: null,
      userId,
      courseId,
      status: "ACTIVE",
      enrolledAt: null,
    }));

  const enrollments = uniqueByCourseId([...backendEnrollments, ...localOnlyEnrollments]);

  return {
    enrollments,
    courseIds: mergedCourseIds,
    count: mergedCourseIds.length,
  };
};

export const notifyEnrollmentsUpdated = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("enrollments-updated"));
  }
};
