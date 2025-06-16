import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import type { UserAttributes } from '../@types/userAttributes';
dotenv.config();

// Création du transporteur pour l'envoi des emails
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: Boolean(process.env.EMAIL_SECURE === 'true'),
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendVerificationEmail = async (
  user: UserAttributes,
  verificationToken: string,
) => {
  const verificationUrl = `${process.env.VERIFICATION_URL}/${verificationToken}`;

  // configuration du mail de vérification
  const mailOptions = {
    from: `GamerChallenges <${process.env.EMAIL_FROM_ADDRESS}>`,
    to: user.email,
    subject: 'Activation de votre compte',
    html: `
      <p>Bonjour ${user.firstname},</p>
      <p>Merci de vous être inscrit chez gamerChallenges.</p>
      <p>Veuillez cliquer sur le lien ci-dessous pour activer votre compte :</p>
      <a href="${verificationUrl}">Activer mon compte</a>
      <p>Ce lien expirera dans 24 heures.</p>
    `,
  };
  
  // Envoi du mail de vérification
  await transporter.sendMail(mailOptions);
};

export default transporter;