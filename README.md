# Palmframe

Tasteful UI components for React, installed in minutes with Claude Code or Codex.

Palmframe is a [shadcn registry](https://ui.shadcn.com/docs/registry): each component is published as JSON that the shadcn CLI copies into your project. The site at [www.palmframe.com](https://www.palmframe.com) hosts the registry, the documentation and the agent endpoints.

## Using a component

In a project set up with [shadcn/ui](https://ui.shadcn.com/docs/installation):

```bash
npx shadcn@latest add https://www.palmframe.com/r/inset-card.json
```

Or add the registry to `components.json` and install by name:

```json
{
  "registries": {
    "@palmframe": "https://www.palmframe.com/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @palmframe/inset-card
```

Agents can read [`/llms.txt`](https://www.palmframe.com/llms.txt), [`/llms-full.txt`](https://www.palmframe.com/llms-full.txt) or the `.md` version of any docs page.

## How the site is built

- **Registry:** components live in `registry/new-york/*.tsx` and are listed in `registry.json`. `npm run registry:build` writes `public/r/*.json`, served as static files. Demos for the docs and homepage are in `registry/new-york/examples/`.
- **Docs:** MDX in `resources/content/docs`, with navigation in `meta.json`. Go indexes the pages for routing, head tags, `llms.txt`, `llms-full.txt`, `sitemap.xml` and the `.md` version of every page.
- **Backend:** [Laravel for Go](https://laravel.com/go/docs) with Inertia v3. It compiles to one binary that serves the site, the docs and the registry.
- **Frontend:** React 19, TypeScript, Tailwind CSS 4, Vite Plus and shadcn/ui on Base UI with Hugeicons. Code is highlighted at build time with `@pierre/highlights`.

## Development

Requires Go 1.27+, Node.js LTS, the [Laravel CLI](https://laravel.com/go/docs/installation) and Docker.

```bash
npm install
cp .env.example .env        # then set APP_KEY
docker compose up -d        # PostgreSQL, development only
laravel migrate
laravel dev                 # app + queue + Vite; builds the registry first
```

The site runs at http://localhost:8000.

The docs are embedded in the Go binary, and air only watches `.go` files: after editing MDX or `meta.json`, save any Go file so the server rebuilds and `llms.txt` and the `.md` pages pick up the change.

## Adding a component

1. Write `registry/new-york/my-thing.tsx` and list it in `registry.json`.
2. Add a demo in `registry/new-york/examples/my-thing-demo.tsx`.
3. Add `resources/content/docs/components/my-thing.mdx` with `<ComponentPreview name="my-thing" />` and `<InstallCommand name="my-thing" />`.
4. Add `components/my-thing` to `resources/content/docs/meta.json`.

## Deployment

Every push to `master` deploys to www.palmframe.com. To build by hand:

```bash
npm run build               # registry:build + Vite
go build -o app .
./app migrate --force
./app
```

Set `DATABASE_URL`, `APP_URL`, `APP_ENV=production` and `APP_DEBUG=false` in production. `compose.yaml` is for development only.

## Contributing

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): summary`, for example `feat(registry): add date picker`. Common types: `feat`, `fix`, `docs`, `refactor`, `chore`.

## License

[MIT](./LICENSE.md)
