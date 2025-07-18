const getStatusColor = (status: string) => {
  switch (status) {
    case "DRAFT":
      return "bg-gray-500";
    case "PUBLISHED":
      return "bg-green-500";
    case "PENDING_REVIEW":
      return "bg-yellow-500";
    case "REJECTED":
      return "bg-red-500";
  }
  return "bg-gray-500";
};

export default getStatusColor;
