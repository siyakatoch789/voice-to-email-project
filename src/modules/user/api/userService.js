// src/modules/user/api/services/userService.js

import apiClient from "../../../shared/services/api-client.js";

export const sendVoiceToEmail = async (formData) => {
  const response = await apiClient.post("/api/voice-to-email", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
};