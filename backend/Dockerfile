# syntax=docker/dockerfile:1

# ---- Base: FrankenPHP (PHP 8.4 + Caddy) ----
FROM dunglas/frankenphp:1-php8.4 AS base

ENV SERVER_NAME=:80
WORKDIR /app

# System deps + PHP extensions required by Symfony + PostgreSQL
RUN apt-get update && apt-get install -y --no-install-recommends \
        git unzip libpq-dev libicu-dev libzip-dev \
    && install-php-extensions \
        pdo_pgsql intl zip opcache \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Composer (copied from official image)
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# ---- Production image ----
FROM base AS prod

ENV APP_ENV=prod

# Install dependencies first (better layer caching)
COPY composer.json composer.lock symfony.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --prefer-dist --no-progress

# Copy application source
COPY . .

RUN composer dump-autoload --no-dev --classmap-authoritative \
    && composer run-script --no-dev post-install-cmd || true \
    && mkdir -p var/cache var/log \
    && chown -R www-data:www-data var

COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

ENTRYPOINT ["entrypoint.sh"]
CMD ["frankenphp", "run", "--config", "/etc/caddy/Caddyfile"]
