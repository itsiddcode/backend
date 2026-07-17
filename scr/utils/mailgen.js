import Mailgen from "mailgen";
import nodemailer from "nodemailer";

const SendEmail = async (options) => {
  const mailgenerator = new Mailgen({
    product: {
      name: "Task Manager",
      link: "https://taskmanagerlink.com",
    },
  });

  const emailTextual = mailgenerator.generatePlaintext(options.Mailgencontent);
  const emailHtml = mailgenerator.generate(options.Mailgencontent);

  const transport = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
      user: process.env.MAILTRAP_SMTP_USER,
      pass: process.env.MAILTRAP_SMTP_PASS,
    },
  });

  const mail = {
    from: "mail.taskmanager@email.com",
    to: options.email,
    subject: options.subject,
    text: emailTextual,
    html: emailHtml,
  };

  try {
    await transport.sendMail(mail);
  } catch (error) {
    console.error(
      "Email service failed silently. Make sure that you have provided your MAILTRAP credentials.",
    );
    console.error("Error:", error);
  }
};

const emailVerificationMailgencontent = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro: "Welcome to our App! We are excited to have you on board.",
      action: {
        instructions:
          "To verify your email, please click on the following button.",
        button: {
          color: "#22BC66",
          text: "Verify your email",
          link: verificationUrl,
        },
      },
      outro:
        "Need help or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

const ForgotpasswordMailgencontent = (username, passwordResetUrl) => {
  return {
    body: {
      name: username,
      intro: "We got a request to reset your account password.",
      action: {
        instructions: "To reset your password, click on the following button.",
        button: {
          color: "#22BC66",
          text: "Reset your password",
          link: passwordResetUrl, // ✅ Fixed typo
        },
      },
      outro:
        "Need help or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

export {
  emailVerificationMailgencontent,
  ForgotpasswordMailgencontent,
  SendEmail,
};
