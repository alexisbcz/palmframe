package full

import (
	"fmt"
	"strings"

	"go.laravel.com/web"

	"app/docs"
)

// Show serves /llms-full.txt: every docs page concatenated as Markdown.
func Show(r *web.Request) *web.Response {
	var b strings.Builder
	for _, page := range docs.All() {
		fmt.Fprintf(&b, "# %s\n\n%s\n\n%s\n", page.Title, page.Description, page.Markdown)
	}

	return web.Text(b.String()).WithHeader("Content-Type", "text/plain; charset=utf-8")
}
