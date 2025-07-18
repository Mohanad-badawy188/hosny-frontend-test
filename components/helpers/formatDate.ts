export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("ar-EG", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};
