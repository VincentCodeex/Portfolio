#!/usr/bin/env bash
set -e

cd /var/www/html

# Normalize APP_KEY for Laravel Encrypter (accepts base64:... or derives a 32-byte key from Render generateValue)
if [ -n "$APP_KEY" ]; then
  if ! echo "$APP_KEY" | grep -q "^base64:"; then
    if [ "${#APP_KEY}" -ne 32 ]; then
      export APP_KEY="base64:$(php -r 'echo base64_encode(hash("sha256", getenv("APP_KEY"), true));')"
    fi
  fi
else
  export APP_KEY="base64:$(php -r 'echo base64_encode(random_bytes(32));')"
fi

# Dynamically bind Apache to Render's $PORT (defaults to 10000)
LISTEN_PORT="${PORT:-10000}"
sed -ri "s/^Listen [0-9]+/Listen ${LISTEN_PORT}/" /etc/apache2/ports.conf
sed -ri "s/<VirtualHost \*:[0-9]+>/<VirtualHost *:${LISTEN_PORT}>/" /etc/apache2/sites-available/000-default.conf

# Ensure Laravel writable directories and symlinks exist
mkdir -p storage/app/public/media \
         storage/framework/cache/data \
         storage/framework/sessions \
         storage/framework/views \
         storage/logs \
         bootstrap/cache \
         database

rm -rf public/css public/js public/image public/storage
ln -s /var/www/html/css public/css
ln -s /var/www/html/js public/js
ln -s /var/www/html/image public/image
php artisan storage:link || ln -s /var/www/html/storage/app/public public/storage

# Automatically initialize SQLite file when DB_CONNECTION is sqlite (or no DB_URL is set)
if [ "${DB_CONNECTION:-sqlite}" = "sqlite" ] || [ -z "${DB_URL}${DB_HOST}" ]; then
  export DB_CONNECTION=sqlite
  export DB_DATABASE="${DB_DATABASE:-/var/www/html/database/database.sqlite}"
  touch "$DB_DATABASE"
  chown www-data:www-data /var/www/html/database "$DB_DATABASE"
  chmod 664 "$DB_DATABASE"
fi

chown -R www-data:www-data storage bootstrap/cache
chmod -R 775 storage bootstrap/cache

# Wait briefly if external PostgreSQL is configured and still starting up
if [ "$DB_CONNECTION" = "pgsql" ]; then
  php -r '
  for ($i = 0; $i < 15; $i++) {
      try {
          require "vendor/autoload.php";
          $app = require "bootstrap/app.php";
          $app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
          Illuminate\Support\Facades\DB::connection()->getPdo();
          exit(0);
      } catch (Throwable $e) {
          fwrite(STDERR, "Waiting for database (" . ($i + 1) . "/15): " . $e->getMessage() . "\n");
          sleep(2);
      }
  }
  '
fi

php artisan migrate --force

php -r '
require "vendor/autoload.php";
$app = require "bootstrap/app.php";
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$markerFile = storage_path("app/.synced_commit");
$currentCommit = getenv("RENDER_GIT_COMMIT") ?: "local";
$lastCommit = file_exists($markerFile) ? trim(file_get_contents($markerFile)) : "";

if (App\Models\User::count() === 0 || App\Models\PortfolioContent::count() === 0 || ($currentCommit !== "local" && $currentCommit !== $lastCommit)) {
    putenv("FORCE_SNAPSHOT_SEED=true");
    $_ENV["FORCE_SNAPSHOT_SEED"] = "true";
    Illuminate\Support\Facades\Artisan::call("db:seed", ["--class" => "DatabaseSeeder", "--force" => true]);
    echo Illuminate\Support\Facades\Artisan::output();
    @file_put_contents($markerFile, $currentCommit);
}

// Restore seeded/snapshot media files into ephemeral storage/app/public if container restarted
Illuminate\Support\Facades\Storage::disk("public")->makeDirectory("media");
$snapshotFile = database_path("seeders/portfolio_snapshot.json");
$snapshotSources = [];
if (file_exists($snapshotFile)) {
    foreach (json_decode(file_get_contents($snapshotFile), true) ?: [] as $rec) {
        foreach ($rec["media"] ?? [] as $m) {
            if (!empty($m["file_path"]) && !empty($m["source_image"])) {
                $snapshotSources[$m["file_path"]] = $m["source_image"];
            }
        }
    }
}

foreach (App\Models\PortfolioMedia::all() as $media) {
    if ($media->file_path && !str_starts_with($media->file_path, "http") && !Illuminate\Support\Facades\Storage::disk("public")->exists($media->file_path)) {
        $relSource = $snapshotSources[$media->file_path] ?? $media->file_name;
        $fallback = base_path("image/" . ltrim($relSource, "/"));
        if (!file_exists($fallback)) {
            $fallback = base_path("image/uploads/" . basename($media->file_path));
        }
        if (file_exists($fallback)) {
            Illuminate\Support\Facades\Storage::disk("public")->put($media->file_path, file_get_contents($fallback));
        }
    }
}
'

chown -R www-data:www-data storage bootstrap/cache
if [ "$DB_CONNECTION" = "sqlite" ] && [ -f "$DB_DATABASE" ]; then
  chown www-data:www-data /var/www/html/database "$DB_DATABASE"
fi

php artisan config:clear
php artisan route:cache
php artisan view:cache

exec apache2-foreground
