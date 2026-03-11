import nodemailer from "nodemailer";

export async function sendEmail(email, summary) {

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "AI Generated Sales Summary",
    text: summary
  });

}