export const getStatusColor = (status: string | boolean) => {
  if (status == "Sangat Baik" || status == true) {
    return "bg-blue-100 text-blue-800 border-blue-200";
  } else if (status == "Baik") {
    return "bg-green-100 text-green-800 border-green-200";
  } else if (status == "Cukup") {
    return "bg-yellow-100 text-yellow-800 border-yellow-200";
  } else {
    return "bg-gray-100 text-gray-800 border-gray-200";
  }
};


export const getScoreColor = (score: number | undefined) => {
    if (!score) return "bg-gray-100 text-gray-600 border-gray-200"
    if (score >= 80) return "bg-green-100 text-green-700 border-green-200"
    if (score >= 60) return "bg-yellow-100 text-yellow-700 border-yellow-200"
    return "bg-red-100 text-red-700 border-red-200"
}