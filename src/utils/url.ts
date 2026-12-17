export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL;
  const normalized = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${normalized}`.replace(/\/{2,}/g, '/');
}

export function isSafeHttpsUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isSafeLocalPath(value: string): boolean {
  if (!value || value.startsWith('http://') || value.startsWith('https://')) {
    return false;
  }

  if (value.includes('..') || value.startsWith('//')) {
    return false;
  }

  return /^[A-Za-z0-9._/-]+$/.test(value);
}

export function isSafeVideoUrl(value: string): boolean {
  if (isSafeLocalPath(value)) {
    return true;
  }

  return isSafeHttpsUrl(value);
}
