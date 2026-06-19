#!/bin/sh
set -e

# Wait for the database to be reachable, then run migrations on boot.
if [ "$APP_ENV" = "prod" ]; then
    echo "[entrypoint] Warming up cache..."
    php bin/console cache:clear --no-warmup || true
    php bin/console cache:warmup || true

    echo "[entrypoint] Waiting for database..."
    until php bin/console dbal:run-sql "SELECT 1" >/dev/null 2>&1; do
        sleep 2
    done

    echo "[entrypoint] Running migrations..."
    php bin/console doctrine:migrations:migrate --no-interaction --allow-no-migration || true
fi

exec "$@"
