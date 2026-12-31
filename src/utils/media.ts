const availableMediaSet = new Set<string>(
  typeof __AVAILABLE_MEDIA__ !== 'undefined' ? __AVAILABLE_MEDIA__ : []
);

export function hasMediaAsset(path: string | undefined): boolean {
  if (!path) return false;
  if (/^https?:\/\//i.test(path)) return true;
  return availableMediaSet.has(path);
}
