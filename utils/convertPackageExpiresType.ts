export function convertPackageExpiresType(value: string): string {
  if (value === "DAY") {
    return "Günlük";
  } else if (value === "MONTH") {
    return "Aylık";
  } else if (value === "YEAR") {
    return "Yıllık";
  } else {
    return "";
  }
}
