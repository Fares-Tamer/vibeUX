import axios from "axios";


export const sendPromptApi = async (prompt) => {
  const { data } = await axios.post(
    "https://nonerrantly-pterylological-ben.ngrok-free.dev",
    { prompt }
  );

  return data;
};
