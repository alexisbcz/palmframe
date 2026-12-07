package llms

import (
	"fmt"
	"strings"

	"go.laravel.com/config"
	"go.laravel.com/web"

	"app/docs"
)

// Show serves /llms.txt: an index of the documentation for language models.
func Show(r *web.Request) *web.Response {
	app := config.From(r).App

	var b strings.Builder
	fmt.Fprintf(&b, "# %s\n\n> A starter kit for building and publishing your own shadcn registry components.\n", app.Name)

	for _, section := range docs.Sections() {
		fmt.Fprintf(&b, "\n## %s\n\n", section.Title)
		for _, page := range section.Pages {
			fmt.Fprintf(&b, "- [%s](%s%s.md): %s\n", page.Title, app.URL, page.URL, page.Description)
		}
	}

	return web.Text(b.String()).WithHeader("Content-Type", "text/plain; charset=utf-8")
}
