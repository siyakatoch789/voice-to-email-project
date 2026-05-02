import apiClient from "./api-client";

export const sendEmailApi = async (data) => {
  try {
    const response = await apiClient.post(
      "/api/voice-to-email",
      data
    );
    return response.data;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};