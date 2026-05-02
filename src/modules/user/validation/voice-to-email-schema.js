import * as Yup from "yup";

export const voiceToEmailSchema = Yup.object().shape({
  message: Yup.string()
    .min(5, "Message must be at least 5 characters")
    .required("Message is required"),
});
