export const formatDate = (
  datetime: Date | string,
  forHuman?: boolean,
): string => {
  // JSON responses serialize dates as ISO strings, which Intl cannot format directly.
  const date = new Date(datetime);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  if (forHuman) {
    return new Intl.RelativeTimeFormat("en-US", { numeric: "auto" }).format(
      Math.floor((date.getTime() - Date.now()) / 1000 / 60),
      "minute",
    );
  }

  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

export const formatCalendarDate = (date: string): string => {
  const parsedDate = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
};
