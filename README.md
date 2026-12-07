# Palmframe

Palmframe is a [Laravel for Go](https://laravel.com/go/docs) template, adapted from [startercn](https://startercn.vercel.app/), for building and publishing your own shadcn registry components, with a landing page and docs.

- **Backend:** Laravel for Go (Inertia v3). PostgreSQL in development runs through `compose.yaml`.
- **Frontend:** React 19, TypeScript, Tailwind 4, Vite Plus, every shadcn/ui component (Base UI, Hugeicons, small radius, pointer cursor).
- **Docs:** MDX in `resources/content/docs`, with navigation in `meta.json`. Go indexes the pages for routing, head tags, `llms.txt`, `llms-full.txt`, `sitemap.xml` and a `.md` version of every page.
- **Registry:** `registry/new-york/*.tsx` + `registry.json` → `npm run registry:build` → `public/r/*.json`.

## Development

```bash
npm install
cp .env.example .env        # then set APP_KEY, or keep the one `laravel new` generated
docker compose up -d        # PostgreSQL (development only)
laravel migrate
laravel dev                 # app + queue + Vite; also builds the registry first
```

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): summary`, e.g. `feat(registry): add date picker` or `fix(header): use official GitHub mark`. Common types: `feat`, `fix`, `docs`, `refactor`, `chore`.

## Production

```bash
npm run build               # registry:build + Vite
go build -o app .
./app migrate --force
./app
```

Set `DATABASE_URL`, `APP_URL`, `APP_ENV=production` and `APP_DEBUG=false` in the production environment. `compose.yaml` is not used there.

## Adding a component

1. Add `registry/new-york/my-thing.tsx` and list it in `registry.json`.
2. Add `resources/content/docs/components/my-thing.mdx` with `<ComponentPreview name="my-thing" />` and `<InstallCommand name="my-thing" />`.
3. Add `components/my-thing` to `resources/content/docs/meta.json`.

## License

[MIT](./LICENSE.md)
