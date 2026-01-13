up:
	cd infra && docker compose up --build

down:
	cd infra && docker compose down

seed:
	cd apps/backend && pnpm run seed

migrate:
	cd apps/backend && pnpm run migrate

test:
	cd tests/playwright && pnpm test
