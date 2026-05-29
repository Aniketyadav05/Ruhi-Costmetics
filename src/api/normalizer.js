export function normalizeDataKeys(data) {
  if (Array.isArray(data)) {
    return data.map(item => normalizeDataKeys(item));
  } else if (data !== null && typeof data === 'object') {
    const normalized = {};
    for (const key in data) {
      let newKey = key;
      if (newKey.endsWith('ID')) {
        newKey = newKey.slice(0, -2) + 'Id';
      }
      normalized[newKey] = normalizeDataKeys(data[key]);
    }
    return normalized;
  }
  return data;
}
