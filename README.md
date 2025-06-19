# GamerChallenges

## Mise en place et utilisation du backend

### Installer les dépendances

```bash
npm i
```

### Configuration du .env

Copier le fichier .env.example et le renommer '.env'.
Remplacer les variables par les valeurs de votre configuration.

'PORT': remplacer par le port de votre serveur.

'DB_URL':
-remplacer le champs <ADMIN_USER> par votre nom d'utilisateur.
-remplacer le champs <ADMIN_PASSWORD> par votre mot de passe.
-remplacer le champs <DB_NAME> par votre nom de base de données.
-remplacer le champs <PORT> par le port de votre serveur BDD.

'JWT_SECRET': remplacer par votre clé secrète.
'JWT_REFRESH_SECRET_KEY': remplacer par votre clé secrète de rafraichissement.

'EMAIL_HOST': remplacer par votre serveur SMTP.
'EMAIL_PORT': remplacer par le port de votre serveur SMTP.
'EMAIL_USER': remplacer par votre adresse email.
'EMAIL_PASS': remplacer par votre mot de passe.
'EMAIL_FROM_NAME': remplacer par le nom du service qui envoie les emails.
'EMAIL_FROM_ADDRESS': remplacer par l'adresse email du service qui envoie les emails.
'VERIFICATION_URL': remplacer par l'URL de votre application.

'VERIFICATION_URL': remplacer par l'URL de votre application, dans ce projet '<http://localhost:3000/verify>'.

Pour une configuration de test simple et rapide, utiliser [ethereal](https://ethereal.email/). et cliquer sur 'Create Ethereal account'.
**Si vous utilisez ethereal, les mails seront envoyés à l'adresse email d'ethereal, peu importe le mail que vous avez mis en tant que destinataire.**

### Création du docker

```bash
docker compose up
```

## Utilisations de la doc Swagger

Lancer le backend avec les étapes d'avant, puis dans le navigateur se rendre => [SUR CE LIEN](http://localhost:3000/docs/)

ou sur ce fichier pour ceux qui prefere: => [ICI](./docs/endpoints.md)

## Utilisation de vitest

```bash
npm run vitest
```
