export function formatLocalTime(isoUTC: string) {
  try {
    const d = new Date(isoUTC);
    return d.toLocaleString(undefined, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return isoUTC;
  }
}
