package llms

import (
	"fmt"
	"strings"

	"go.laravel.com/config"
	"go.laravel.com/web"

	"app/docs"
)

// Show serves /llms.txt: how to install components and an index of the docs.
func Show(r *web.Request) *web.Response {
	app := config.From(r).App

	var b strings.Builder
	fmt.Fprintf(&b, "# %s\n\n", app.Name)
	b.WriteString("> Tasteful UI components for React, installed in minutes with Claude Code or Codex.\n\n")
	fmt.Fprintf(&b, "%s is a shadcn registry: each component is one .tsx file that the shadcn CLI copies into the project, built on shadcn/ui and Tailwind CSS 4. Every component is free and open source (MIT).\n", app.Name)

	b.WriteString("\n## How to add a component\n\n")
	fmt.Fprintf(&b, "- Install: `npx shadcn@latest add %s/r/<name>.json` - the file lands in components/ui.\n", app.URL)
	fmt.Fprintf(&b, "- Short names: register `\"@palmframe\": \"%s/r/{name}.json\"` under \"registries\" in components.json, then `npx shadcn@latest add @palmframe/<name>`.\n", app.URL)
	b.WriteString("- Import from `@/components/ui/<name>` and keep the component's own styles; adapt only content and props.\n")
	fmt.Fprintf(&b, "- Registry index: %s/r/registry.json\n", app.URL)

	for _, section := range docs.Sections() {
		fmt.Fprintf(&b, "\n## %s\n\n", section.Title)
		for _, page := range section.Pages {
			fmt.Fprintf(&b, "- [%s](%s%s.md): %s\n", page.Title, app.URL, page.URL, page.Description)
		}
	}

	fmt.Fprintf(&b, "\n## Optional\n\n- [Full documentation](%s/llms-full.txt): every docs page in one file\n", app.URL)

	return web.Text(b.String()).WithHeader("Content-Type", "text/plain; charset=utf-8")
}
