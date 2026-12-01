
const sendEmail = async ({ to, subject, html }) => {
  try {
    const response = await fetch(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          "api-key": process.env.BREVO_API_KEY,
        },
        body: JSON.stringify({
          sender: {
            name: process.env.BREVO_SENDER_NAME,
            email: process.env.BREVO_SENDER_EMAIL,
          },
          to: [{ email: to }],
          subject,
          htmlContent: html,
        }),
      }
    );
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Email sending failed");
    }
    return {success:true,message:"OTP has been sent successfully."};

  } catch (error) {
    console.error("Email service error:", error.message);
    return {success:false,message:"Error in Sending OTP."};

  }
};

module.exports = sendEmail;
