# Description technique de la solution

## Architecture
- **Frontend** : React (Vite) + TailwindCSS
- **Backend** : Node.js + Express + MongoDB
- **Base de données** : MongoDB Atlas
- **Paiement** : Stripe API
- **Authentification** : JWT + bcrypt
- **Hébergement** :
  - Frontend : Netlify / Vercel
  - Backend : Render / Railway
  - Base de données : MongoDB Atlas

## Sécurité
- HTTPS obligatoire
- Hash des mots de passe
- Protection CSRF et CORS
- Sauvegardes automatiques MongoDB

## Écoconception
- Lazy loading des images
- Optimisation du code (Tree-shaking, minification)
- Réduction des appels réseau
- Hébergement vert
