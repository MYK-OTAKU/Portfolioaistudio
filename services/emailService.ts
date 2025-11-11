
interface EmailParams {
  templateId?: string;
  subject: string;
  userName?: string;
  userEmail?: string;
  message: string;
  html?: string;
}

/**
 * Simulates sending an email.
 * This function can be replaced with a real email service provider like EmailJS.
 * It currently logs the email to the console and returns a promise.
 * @param params - The email parameters.
 * @returns A promise that resolves on success or rejects on failure.
 */
export const sendEmail = (params: Partial<EmailParams>): Promise<string> => {
  return new Promise((resolve, reject) => {
    console.log("Simulating email sending with params:", params);

    // This timeout simulates the network request to an email service
    setTimeout(() => {
      // Simulate a potential error for testing purposes
      if (params.userEmail?.includes('error') || params.message.includes('error')) {
        console.error("Simulated email sending failed.");
        reject(new Error("Failed to send email."));
      } else {
        console.log("Simulated email sending successful.");
        resolve("Email sent successfully.");
      }
    }, 1500);
  });
};
