import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import type { UserAttributes } from '../@types/userAttributes';
import type { Request, Response } from 'express';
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

// On stocke le dernier email envoyé pour les tests dans cette variable
let lastActivationUrl: string | null = null;
let lastResetUrl: string | null = null;

export const sendVerificationEmail = async (user: UserAttributes, verificationToken: string) => {
  const verificationUrl = `${process.env.VERIFICATION_BASE_URL}/${verificationToken}`;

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

  await transporter.sendMail(mailOptions);

  // Si on est en mode test, on stocke le lien de vérification dans la variable lastActivationUrl
  if (process.env.ENABLE_TEST_ROUTE === 'true') {
    lastActivationUrl = `${process.env.TEST_VERIFICATION_BASE_URL}/${verificationToken}`;
  }
};

export const sendPasswordResetEmail = async (user: UserAttributes, resetToken: string) => {
  const resetUrl = `${process.env.RESET_PASSWORD_BASE_URL}/${resetToken}`;

  // configuration du mail de réinitialisation de mot de passe
  const mailOptions = {
    from: `GamerChallenges <${process.env.EMAIL_FROM_ADDRESS}>`,
    to: user.email,
    subject: 'Réinitialisation de votre mot de passe',
    html: `
      <p>Bonjour ${user.firstname},</p>
      <p>Vous avez demandé à réinitialiser votre mot de passe.</p>
      <p>Veuillez cliquer sur le lien ci-dessous pour réinitialiser votre mot de passe :</p>
      <a href="${resetUrl}">Réinitialiser mon mot de passe</a>
      <p>Ce lien expirera dans 24 heures.</p>
    `,
  };

  await transporter.sendMail(mailOptions);

  // Si on est en mode test, on stocke le lien de réinitialisation dans la variable lastResetUrl
  if (process.env.ENABLE_TEST_ROUTE === 'true') {
    lastResetUrl = `${process.env.TEST_RESET_PASSWORD_BASE_URL}/${resetToken}`;
  }
};

export default transporter;

// fonction pour tester le dernier email envoyé placé dans le fichier nodemailer.ts car
// on a besoin de la variable lastActivationUrl
export async function testLastActivationUrl(_req: Request, res: Response): Promise<void> {
  // Si on est pas en mode test, on renvoie une erreur
  if (process.env.ENABLE_TEST_ROUTE !== 'true') {
    res.status(403).send('Forbidden');
    return;
  }

  // Si on n'a pas d'email envoyé, on renvoie une erreur
  if (!lastActivationUrl) {
    res.status(404).send('No activation URL found');
    return;
  }

  res.json({ url: lastActivationUrl });
}
