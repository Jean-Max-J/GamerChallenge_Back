import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import SMTPTransport from 'nodemailer/lib/smtp-transport';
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
let lastActivationEmail: string | null = null;

export const sendVerificationEmail = async (user: UserAttributes, verificationToken: string) => {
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

  // Envoi du mail de vérification et stockage de l'email envoyé pour les tests
  const info: SMTPTransport.SentMessageInfo = await transporter.sendMail(mailOptions);

  // Si on est en mode test, on stocke l'email envoyé dans la variable lastActivationEmail
  if (process.env.NODE_ENV === 'test') {
    lastActivationEmail = nodemailer.getTestMessageUrl(info) || null;
  }
};

export default transporter;

// fonction pour tester le dernier email envoyé placé dans le fichier nodemailer.ts car
// on a besoin de la variable lastActivationEmail
export async function testLastActivationEmail(req: Request, res: Response): Promise<void> {
  if (process.env.ENABLE_TEST_ROUTE !== 'true') {
    res.status(403).send('Forbidden');
    return;
  }

  if (!lastActivationEmail) {
    res.status(404).send('No email found');
    return;
  }

  const html = await fetch(lastActivationEmail).then((r) => r.text());
  const match = html.match(/href="(https?:\/\/[^"]+)"/);
  const activationLink = match?.[1];

  if (!activationLink) {
    res.status(500).send('Activation link not found');
    return;
  }

  res.json({ url: activationLink });
}
