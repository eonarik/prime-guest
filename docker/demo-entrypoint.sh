#!/bin/sh
set -eu

echo "Prime Guest demo: applying migrations"
npm run db:migrate

echo "Prime Guest demo: refreshing demo tenant"
npm run seed:prime-guest -- --reset

echo "Prime Guest demo: ensuring administrator"
printf '%s\n' "${DEMO_ADMIN_PASSWORD:-primeguest-demo}" |
  node scripts/create-admin.mjs \
    --username "${DEMO_ADMIN_USERNAME:-demo}" \
    --password-stdin \
    --if-empty

echo "Prime Guest demo: starting http://127.0.0.1:${DEMO_PORT:-3000}"
exec npm run dev
