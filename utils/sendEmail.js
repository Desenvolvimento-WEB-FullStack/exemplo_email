import nodemailer from "nodemailer";

const MAILTRAP_FROM = '"Mailtrap Test" <no-reply@demomailtrap.com>';

const transporter = nodemailer.createTransport({
  host: "live.smtp.mailtrap.io",
  port: 587,
  secure: false,
  auth: {
    user: "smtp@mailtrap.io",
    pass: "8a3131e63ee8f34100bc969ebd443fc4",
  },
});

async function enviarEmail(destinatario, template) {
  try {
    await transporter.verify();
    console.log("Email verificado com sucesso");

    const info = await transporter.sendMail({
      from: MAILTRAP_FROM,
      to: destinatario,
      subject: "Redefinição de senha",
      html: template,
    });

    console.log("Email enviado:", info.messageId);
  } catch (err) {
    console.error("Erro ao enviar email:", err);
  }
}

export default enviarEmail;
