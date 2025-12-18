"use server";

import { z } from "zod";
import { aiSpamFilter, type AISpamFilterInput } from "@/ai/flows/ai-spam-filter";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export type ContactFormState = {
  message: string;
  isSpam?: boolean;
  reason?: string | null;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  } | null;
};

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      message: "Validation failed.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const spamCheckInput: AISpamFilterInput = validatedFields.data;

  try {
    const spamResult = await aiSpamFilter(spamCheckInput);

    if (spamResult.isSpam) {
      return {
        message: "Spam detected.",
        isSpam: true,
        reason: spamResult.reason,
      };
    }

    // Here you would typically save the data to a database
    // For this example, we'll just simulate success
    console.log("Form submitted successfully:", validatedFields.data);

    return { message: "Your message has been sent successfully!", isSpam: false };

  } catch (error) {
    console.error("Error processing contact form:", error);
    return {
      message: "An unexpected error occurred. Please try again later.",
    };
  }
}
