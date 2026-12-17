# Деплой Prime Guest — инструкция для агента

Документ описывает текущий прод и целевой поток выкладки через GitHub Actions.
Живой пример: https://prime-guest.ru (после включения DNS и TLS).

## 1. Прод-сервер

| Параметр | Значение |
| --- | --- |
| Хост | `root@141.133.184.169` (`snow.option.fvds.ru`), вход по ключу |
| ОС | Ubuntu, nginx 1.24 |
| Приложение | `/var/www/prime-guest/app` (владелец `primeguest:primeguest`) |
| Данные | `/var/www/prime-guest/data/database.sqlite` (SQLite, вне релиза) |
| env | `/etc/prime-guest.env` (root, 600) |
| systemd | `prime-guest.service`, слушает `0.0.0.0:3100` |
| nginx | `/etc/nginx/sites-available/prime-guest.ru` + симлинк в `sites-enabled` |
| Доступ извне | только 80/443 через nginx; 3100 закрыт ufw |

На сервере **уже работают другие сайты** (`cuei.ru`, docker-бэкенд на `127.0.0.1:3000`).
Запрещено: менять `sites-enabled/default`, `sites-enabled/cuei.ru`, `nginx.conf`,
перезапускать чужие сервисы/контейнеры, занимать порты 80/443/3000.

## 2. Ручной деплой (текущий способ)

`rsync` на сервере нет — используем tar по ssh.

```bash
cd website-template
npm ci
npm run build

ssh root@141.133.184.169 'rm -rf /var/www/prime-guest/app/build && mkdir -p /var/www/prime-guest/app/build'
tar -C build -czf - . | ssh root@141.133.184.169 'tar -C /var/www/prime-guest/app/build -xzf -'
cat package.json | ssh root@141.133.184.169 'cat > /var/www/prime-guest/app/package.json'
ssh root@141.133.184.169 'chown -R primeguest:primeguest /var/www/prime-guest/app && systemctl restart prime-guest'
```

Проверка без DNS:

```bash
ssh root@141.133.184.169 'curl -s -o /dev/null -w "%{http_code}\n" -H "Host: prime-guest.ru" http://127.0.0.1/'
# ожидается 200
```

`node_modules` на сервере установлен один раз (`npm ci --omit=dev` в `/var/www/prime-guest/app`).
При изменении зависимостей — повторить установку вручную под `primeguest`.

## 3. Nginx

Файл в репозитории: `deploy/nginx/prime-guest.ru.conf`.
WebSocket-апгрейд для чата обеспечивает `map` в `/etc/nginx/conf.d/00-prime-guest-upgrade.conf`.

```bash
cat deploy/nginx/prime-guest.ru.conf | ssh root@141.133.184.169 \
  'cat > /etc/nginx/sites-available/prime-guest.ru'
ssh root@141.133.184.169 'nginx -t && systemctl reload nginx'
```

`nginx -t` печатает warning про `TLSv1.2` из конфига `cuei.ru` — это чужой конфиг, игнорировать.

## 4. DNS и TLS (после включения домена)

1. A-записи: `prime-guest.ru` и `www.prime-guest.ru` → `141.133.184.169`.
2. Проверка: `dig +short prime-guest.ru`.
3. Выпуск сертификата (certbot уже установлен):
   ```bash
   ssh root@141.133.184.169 'certbot --nginx -d prime-guest.ru -d www.prime-guest.ru'
   ```
   certbot сам добавит 443-блок и редирект с 80.
4. Проверить автопродление: `certbot renew --dry-run`.
5. Убедиться, что `www` редиректит на apex, чат открывается по wss.

### Автовыпуск сертификата (уже на сервере)

Пока DNS не делегирован, certbot запускать бессмысленно. На сервере стоит
`prime-guest-tls.timer` (каждые 3 минуты): скрипт `/usr/local/bin/prime-guest-tls.sh`
проверяет, что `prime-guest.ru` резолвится в `141.133.184.169`, и только тогда
выпускает сертификат через `certbot --nginx --redirect` и отключает таймер.

Проверка:

```bash
ssh root@141.133.184.169 'systemctl list-timers prime-guest-tls --no-pager; ls /etc/letsencrypt/live'
```

## 5. Целевой поток GitHub Actions

Workflow: `.github/workflows/deploy.yml`. Триггер — push в `main` или ручной запуск.
Собирает артефакт на раннере, выкладывает по ssh, перезапускает сервис.

Секреты репозитория:

| Секрет | Назначение |
| --- | --- |
| `DEPLOY_SSH_KEY` | приватный ключ деплой-пользователя (ed25519, без пароля) |
| `DEPLOY_HOST` | `141.133.184.169` |
| `DEPLOY_USER` | `root` (или отдельный deploy-пользователь с sudo) |

Переменная репозитория `DEPLOY_ENABLED=true` включает job (по умолчанию выключен,
чтобы форки и PR не пытались деплоить).

Порядок в job:

1. `actions/checkout`, `actions/setup-node@v4` (node 22, cache npm).
2. `npm ci && npm run build`.
3. Упаковать `build/`, `package.json`, `package-lock.json` в `release.tgz`.
4. `scp release.tgz` на сервер, распаковать в `/var/www/prime-guest/app`.
5. `systemctl restart prime-guest`, smoke-check через curl с `Host: prime-guest.ru`.

Откат: предыдущий `build/` сохраняется в `app/backup/build-<timestamp>` перед распаковкой.

## 6. Чек-лист перед деплоем

- [ ] `npm run build` проходит локально
- [ ] не менялись `nginx.conf`, `default`, `cuei.ru`
- [ ] миграции/сид не разрушают `data/database.sqlite`
- [ ] `curl -H "Host: prime-guest.ru"` возвращает 200 после рестарта
- [ ] логи: `journalctl -u prime-guest -n 50 --no-pager`
