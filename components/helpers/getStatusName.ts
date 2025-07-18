const getStatusName = (status: string) => {
  switch (status) {
    case "DRAFT":
      return "مسودة";
    case "PUBLISHED":
      return "منشور";
    case "PENDING_REVIEW":
      return "قيد المراجعة";
    case "REJECTED":
      return "مرفوض";
  }
  return status;
};

export default getStatusName;
