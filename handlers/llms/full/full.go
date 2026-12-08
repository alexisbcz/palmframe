package full

import (
	"strings"

	"go.laravel.com/config"
	"go.laravel.com/web"

	"app/docs"
)

// Show serves /llms-full.txt: every docs page concatenated as Markdown.
func Show(r *web.Request) *web.Response {
	url := config.From(r).App.URL

	pages := make([]string, 0, len(docs.All()))
	for _, page := range docs.All() {
		pages = append(pages, page.Markdown(url))
	}

	return web.Text(strings.Join(pages, "\n---\n\n")).WithHeader("Content-Type", "text/plain; charset=utf-8")
}
