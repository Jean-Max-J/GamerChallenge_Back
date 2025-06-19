// Ce fichier me permet de synchroniser les tables

import '../../models/Associations';

import sequelize from '../../configs/sequelize';
// 1. Avant d'effectuer une nouvelle installation
// j'efface l'existant

// console.log("Suppression des tables existantes...🗑");
await sequelize.drop({ cascade: true });

// // 2. Il va synchroniser la bdd en créant
// // de nouvelles tables basées sur mes models en serveur web
// console.log("Définition des tables... 📝");
await sequelize.sync();

// 3. Je ferme la connexion entre le serveur web
// et la bdd après la fin des opérations

console.log('Migration OK ✅ ! On ferme la connexion...');
await sequelize.close();
