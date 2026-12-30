export function getStoredArray(key: string) {
  const saved = localStorage.getItem(key);

  if (!saved) {
    return [];
  }

  try {
    const data: unknown = JSON.parse(saved);

    if (
      Array.isArray(data) &&
      data.every((item) => typeof item === "string")
    ) {
      return data;
    }

    return [];

  } catch {
    return [];
  }
}

export function saveStoredArray(key: string, data: string[]) {
  localStorage.setItem(key, JSON.stringify(data));
}