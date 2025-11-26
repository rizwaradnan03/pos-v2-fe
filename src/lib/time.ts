export const timeformatTime = (seconds: number): string => {
  const d = Math.floor(seconds / 86400);
  seconds %= 86400;
  const h = Math.floor(seconds / 3600);
  seconds %= 3600;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;

  return `${d}h ${h}j ${m}m ${s}d`;
};
