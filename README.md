# La boîte à excuses du dev

TP3 Automatisation — BUT INFO 3, 2026-2027.

## Équipe

| Nom | Rôle |
|---|---|
| Anass Oukara | Propriétaire du dépôt |
| Nino Kircher | Coéquipier |

## Production

URL : https://tp3-boite-a-excuses.vercel.app

## Lancer le projet en local

Prérequis : Podman, Node.js 22. Sur macOS ou Windows, Podman tourne dans une machine virtuelle à créer une fois :

```sh
podman machine init
podman machine start
```

Sur le poste Linux de l'IUT, lancer Podman depuis le menu KDE à la place.

1. Créer le volume et lancer PostgreSQL :

```sh
podman volume create excuses-data
podman run -d \
  --name excuses-db \
  -e POSTGRES_USER=excuses \
  -e POSTGRES_PASSWORD=excuses \
  -e POSTGRES_DB=excuses \
  -v excuses-data:/var/lib/postgresql/data \
  -p 5432:5432 \
  docker.io/library/postgres:16
```

2. Attendre le second message `database system is ready to accept connections` :

```sh
podman logs excuses-db
```

3. Créer la table et insérer les données de démonstration :

```sh
podman exec -i excuses-db psql -U excuses -d excuses < db/schema.sql
podman exec -i excuses-db psql -U excuses -d excuses < db/seed.sql
```

4. Créer `.env.local` à partir de `.env.example` avec :

```
DATABASE_URL=postgresql://excuses:excuses@localhost:5432/excuses
```

5. Installer les dépendances et lancer l'application :

```sh
npm install
npm run dev
```

L'application est sur http://localhost:3000.

## Tests à la main

Pour chaque fonctionnalité : « conforme » ou « écart constaté » (décrivez l'écart).

| Fonctionnalité | Local | Production |
|---|---|---|
| F1 — Lister les excuses | Conforme : les plus récentes en premier, avec texte, catégorie, auteur (« Anonyme » si absent) et votes | Conforme |
| F2 — Ajouter une excuse | Écart constaté : une excuse valide apparaît bien en tête avec 0 vote, et un texte de 3 caractères affiche « Le texte doit faire entre 10 et 200 caractères. » avec le texte et le pseudo conservés. Mais la catégorie choisie est remise à « — Choisir — » après l'erreur : la saisie n'est pas entièrement gardée. | Conforme |
| F3 — Voter | Conforme : « +1 » ajoute un vote en base, le score est conservé après rechargement | Conforme |
| F5 — Dégainer une excuse | Conforme : une excuse différente est tirée au hasard à chaque clic | Conforme |
| F6 — Filtrer par catégorie | Conforme : `/?categorie=GIT` n'affiche que les excuses GIT ; une catégorie inconnue affiche toute la liste, sans erreur | Conforme |
| F7 — Point de santé | Conforme : `/api/health` renvoie `200` et `{"status":"ok","database":"ok"}` ; base arrêtée, `503` et `{"status":"ko","database":"ko"}` | Conforme |

## Réponses aux questions de la partie 1

**1. Après `podman rm -f excuses-db` puis la même commande `podman run`, les excuses sont-elles toujours là ? Pourquoi ?**

Oui. Les données de PostgreSQL ne sont pas stockées dans le conteneur, mais dans le volume `excuses-data`, monté sur `/var/lib/postgresql/data` grâce à l'option `-v`. `podman rm` supprime le conteneur, mais pas le volume.

**2. Pourquoi `.env.local` n'apparaît pas dans `git status` ? Quel fichier est commité à la place ?**

`.env.local` est listé dans `.gitignore`, donc Git l'ignore. C'est voulu : il contient la vraie valeur de `DATABASE_URL`, avec un mot de passe. Il ne doit jamais se retrouver dans le dépôt. À la place, on commite `.env.example`. Il indique quelles variables l'application attend et leur format, avec des valeurs factices. Un nouveau membre de l'équipe le copie en `.env.local` et y met ses propres valeurs.

## Pull request bloquée par la CI (partie 3.3)

Lien : https://github.com/anassouk/tp3-boite-a-excuses/pull/3
