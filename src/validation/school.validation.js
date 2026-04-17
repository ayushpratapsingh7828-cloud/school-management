export const validateSchool = (data) => {
  const { name, address, latitude, longitude } = data;
  if (!name || !address) {
    return "Namae and address are required";
  }
  if (typeof latitude != "number" || typeof longitude !== "number") {
    return "Latitude and Longitude must be numbers";
  }
  return null;
};
