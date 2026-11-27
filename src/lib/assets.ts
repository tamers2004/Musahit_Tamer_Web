const base = import.meta.env.BASE_URL;

export function asset(path: string) {
  const clean = path.replace(/^\/+/, "");
  return `${base}${clean}`;
}
