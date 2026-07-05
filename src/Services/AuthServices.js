import axios from "axios"




export const registerApi = async (userData) => {
  try {
    const formData = new FormData();

    // لف على كل عنصر في ال object
    Object.entries(userData).forEach(([key, value]) => {
      formData.append(key, value);
    });

    const { data } = await axios.post(
      "https://nonerrantly-pterylological-ben.ngrok-free.dev",
      formData
    );

    return data;

  } catch (error) {
  console.log("STATUS:", error.response?.status);
  console.log("DATA:", error.response?.data);
  console.log("FULL:", error);
}
};
