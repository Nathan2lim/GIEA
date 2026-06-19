# GIEA — POC

Proof of concept full-stack. **Aucun lien avec RIVOLT** (hébergé sous `gieastdev.rivolt.fr`).

## Stack

| Couche    | Techno                                   |
|-----------|------------------------------------------|
| Frontend  | React 19 + Vite (TypeScript) → nginx     |
| Backend   | Symfony 8.1 (PHP 8.4) sur FrankenPHP     |
| Base      | PostgreSQL 16                            |
| Proxy     | nginx (reverse-proxy `gieastdev.rivolt.fr`) |
| Run       | Docker Compose                           |

## Architecture

```
            ┌─────────────────────────────────────────┐
 Internet ──► proxy (nginx)  gieastdev.rivolt.fr        │
            │   ├── /api/  ──► backend (Symfony/FrankenPHP)
            │   └── /      ──► frontend (React/Vite + nginx)
            └───────────────────────────┬──────────────┘
                                        ▼
                                   db (PostgreSQL)
```

## Démarrage (Docker)

```bash
cp .env.example .env      # déjà fait : .env contient des secrets générés
docker compose up --build -d
```

L'app est servie sur le port défini par `HTTP_PORT` (défaut `8080`) :
- Front : http://localhost:8080
- API   : http://localhost:8080/api/health · http://localhost:8080/api/hello

### Mise en ligne sur gieastdev.rivolt.fr

Le proxy interne écoute en HTTP sur `HTTP_PORT`. Faire pointer le DNS
`gieastdev.rivolt.fr` vers ce serveur, puis terminer le TLS soit :
- via un nginx/Caddy d'hôte (ou Cloudflare) qui proxy vers `localhost:$HTTP_PORT`, soit
- en exposant directement le port 80/443 (ajouter le certificat dans `proxy/`).

## Développement local (hot reload)

Backend (Symfony) :
```bash
docker compose up db -d
docker run --rm -it -v "$PWD/backend":/app -w /app -p 8000:8000 \
  dunglas/frankenphp:1-php8.4 php -S 0.0.0.0:8000 -t public
```

Frontend (Vite, HMR) :
```bash
cd frontend && npm install && npm run dev   # http://localhost:5173, /api proxifié vers :8000
```

## Endpoints API de démo

| Méthode | Route          | Description                       |
|---------|----------------|-----------------------------------|
| GET     | `/api/health`  | Statut service + connexion DB     |
| GET     | `/api/hello`   | Message de bienvenue              |

## Structure

```
GIEA/
├── backend/        Symfony API (FrankenPHP)
├── frontend/       React + Vite
├── proxy/          nginx reverse-proxy
├── docker-compose.yml
└── .env(.example)
```
