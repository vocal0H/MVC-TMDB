# 🎥 TMDb Explorer – Films et Séries Populaires

Cette application web permet de découvrir les **films** et **séries TV populaires** grâce à l’API de (https://www.themoviedb.org/).  
L’utilisateur peut parcourir les contenus, ajouter ses favoris, et effectuer des recherches par titre.

---

## 🚀 Fonctionnalités

- 🔥 **Affichage des films et séries populaires** depuis l’API TMDb
- ⭐️ **Ajout/Suppression de favoris** (stockés dans `localStorage`)
- 🔍 **Recherche dynamique** dans les films et séries
- 🎨 **Interface responsive**, sombre et moderne
- 🔄 **Architecture modulaire** (controller, model, service, composants)

---

## 🧠 Architecture du projet

Le code est organisé en modules clairs et séparés :

| Fichier / Dossier     | Rôle principal                                                 |
|-----------------------|----------------------------------------------------------------|
| `index.html`          | Structure HTML de la page                                      |
| `style.css`           | Styles de l'application (grilles, dark mode, responsive, etc.) |
| `app.js`              | Point d’entrée, initialise l’app et la recherche               |
| `controller.js`       | Gère la logique (init, favoris, mise à jour)                   |
| `model.js`            | Gère les données et le stockage local                          |
| `service.js`          | Contient les appels `fetch` à l'API TMDb                       |
| `component.js`        | Fonctions d'affichage (films, séries, favoris)                 |
| `search.js`           | Barre de recherche dynamique (affiche résultats en temps réel) |

---

## 🧪 Lancer le projet


1. Ouvre `index.html` dans ton navigateur  
2. Assure-toi d’avoir une connexion internet (pour accéder à l’API TMDb)

---

## 🔑 Clé API

Le projet utilise une **clé API TMDb** dans `service.js` via un token d’authentification (Bearer Token).  
⚠️ Pour un projet en production, il est recommandé de ne **pas exposer la clé** directement côté client.

---

## ✨ Aperçu

![aperçu de l'interface](screenshot.png) <!-- (à remplacer par une capture si tu en as une) -->

---

## 📁 Exemple de structure de fichiers




---

## 📌 À améliorer (pistes futures)

- Login/Logout
- burger menu (media queries)
- Ajouter un système de pagination (films/séries sur plusieurs pages)
- Ajouter les détails des films/séries (page individuelle)
- Améliorer le design (animations, transitions, etc.)
- Internationalisation (traduire en plusieurs langues)

---

## 📄 Licence

Ce projet est libre et ouvert pour apprentissage personnel
Il utilise l'API publique de TMDb à des fins pédagogiques

---

## 🧑‍💻 Développé avec ❤️ par [Nia Dobreva ou Vocal OH!]

