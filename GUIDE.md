# DUELIT : mode d'emploi

## Ce que contient chaque dossier

| Dossier ou fichier | Contenu |
|---|---|
| `index.html` | L'accueil et les menus |
| `jeux/` | Un fichier par jeu (Duno, Ludo, Loup-Garou…) |
| `images/` | Toutes les images, rangées par thème |
| `modeles-3d/` | Les modèles 3D des enchères |
| `styles/` | Les couleurs et la mise en page, dont `animations.css` |
| `scripts/` | Le fonctionnement, dont `animations.js`, `chargement.js` et `traductions.js` |
| `bibliotheques/` | Le moteur d'échecs et la connexion en ligne |
| `application/` | Les projets iPhone et Android |
| `codemagic.yaml` | La fabrication des applications |
| `confidentialite.html` | La page demandée par Apple et Google, **à compléter** |

Pour une mise à jour, remplace seulement le fichier concerné, avec le même nom et dans le même dossier. Le site et les applications utilisent les mêmes fichiers.

## 1. Mettre le site en ligne

Copie tout le contenu dans ton projet GitHub avec GitHub Desktop, puis « Commit » et « Push ».

## 2. Essayer sur Android, sans compte développeur

1. Crée un compte personnel sur codemagic.io avec ton compte GitHub, puis ajoute ton projet.
2. Choisis le fichier `codemagic.yaml`, puis lance « 1. Android - essai ».
3. À la fin, télécharge le fichier `.apk` et ouvre-le sur un téléphone Android.

## 3. Régler Supabase (une seule fois)

1. **Retour de connexion** : Authentication > URL Configuration > Redirect URLs, ajoute la ligne ci-dessous. Garde l'adresse de ton site.

        lu.duelit.app://auth

2. **Suppression du compte** : SQL Editor, colle le contenu de `application/supabase-suppression-compte.sql`, puis « Run ». Essaie d'abord avec un compte d'essai : cela efface aussi les salons en ligne créés par ce compte.
3. **Envoi des e-mails** : configure un service d'envoi (SMTP) dans les réglages Authentication, par exemple Resend ou Brevo. Sans lui, les joueurs ne reçoivent pas leurs messages.
4. **Code dans l'e-mail** : dans Authentication > Email Templates, mets `{{ .Token }}` dans « Magic link or OTP », « Confirm sign up » et « Reset password ». Exemple :

        <h2>Ton code DUELIT</h2>
        <p>Entre ce code dans le jeu :</p>
        <p style="font-size:32px;font-weight:bold;letter-spacing:6px">{{ .Token }}</p>
        <p>Si tu n'as rien demandé, ignore ce message.</p>

5. **Connexion Apple** (compte Apple Developer payant) : suis https://supabase.com/docs/guides/auth/social-login/auth-apple. Le secret Apple expire tous les 6 mois : mets un rappel, sinon la connexion Apple s'arrête.

## 4. Google Play

1. Crée ton compte Play Console, puis ton application « DUELIT ».
2. Dans Codemagic, ajoute `duelit.keystore` dans les signatures Android (Code signing identities). Nom de référence : `duelit`. Les mots de passe sont dans le dossier privé.
3. Lance « 2. Android - Play Store » et télécharge le `.aab`.
4. Dépose-le dans un test fermé sur la Play Console.
5. Avec un compte personnel récent, il faut 12 testeurs inscrits pendant 14 jours de suite avant de pouvoir publier.

## 5. App Store

1. Dans ton compte Apple Developer, crée l'identifiant `lu.duelit.app` avec l'option « Sign in with Apple ». Crée ensuite l'application DUELIT dans App Store Connect.
2. Dans App Store Connect, sous Users and Access > Integrations, crée une clé API et télécharge-la.
3. Dans Codemagic, ajoute cette clé dans l'intégration App Store Connect. Nom : `DUELIT`.
4. Toujours dans Codemagic, crée un groupe de variables `signature-apple` avec une variable secrète `CERTIFICATE_PRIVATE_KEY`. Colle dedans tout le contenu de `cle-apple.pem`.
5. Lance « 3. iPhone et iPad - TestFlight ». L'application arrive dans TestFlight, puis tu l'envoies en validation depuis App Store Connect.

Le nom technique `lu.duelit.app` ne peut plus être changé après la première publication.

## 6. Textes pour les magasins

**Nom :** DUELIT

**Sous-titre (App Store, 30 caractères max.) :** Jeux à deux et entre amis

**Description courte (Google Play, 80 caractères max.) :** Enchères, cartes, plateau et jeux de soirée, contre des robots ou entre amis.

**Description :**

DUELIT réunit tes jeux préférés dans une seule application.

- Enchères : remporte les objets et crée la meilleure pizza, l'île ou la maison de tes rêves, en 3D
- Cartes : Duno, SkiPolit, Solitaire
- Plateau : échecs, dames, Ludo, Moulin, Go, Magnat, bataille navale
- Action : bowling, billard, Mini Foot, Duel Kart, Duel Dunk, Duel Shoot
- Entre amis : Loup-Garou, Imposteur, Undercover, Tu préfères ?, Qui suis-je ?

Joue contre un robot, à plusieurs sur le même téléphone ou en ligne avec un code. Disponible en français, luxembourgeois, allemand, anglais et espagnol.

**Pages à indiquer :** l'adresse de ton site suivie de `confidentialite.html`, et de `confidentialite.html#suppression` pour la suppression du compte.

Il te reste à faire des captures d'écran du jeu sur téléphone et sur tablette. Les icônes sont dans `application/images-magasins/`.

## 7. À vérifier avant l'envoi aux magasins

- Boutons Google et Apple : utiliser leurs logos officiels, selon leurs règles.
- Compte Apple supprimé : Apple demande aussi de révoquer l'autorisation « Sign in with Apple ». Il faut une petite fonction serveur avec ta clé Apple.
- Marques à décider : les vraies applis de « Téléphone idéal » et le thème « Marques » de « Qui suis-je ? ».
- Tester sur un vrai iPhone et un vrai Android : connexion, sons, voix du Loup-Garou, rotation, bouton retour.
- Prévoir un compte de test pour les examinateurs.

## 8. Nouvelle version

Augmente `VERSION` dans `codemagic.yaml` (par exemple `1.0.1`), envoie sur GitHub et relance la fabrication.
