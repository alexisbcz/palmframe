package docs

import (
	"net/http"
	"strings"

	"go.laravel.com/config"
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/docs"
)

// Show renders a docs page, or its Markdown source when the URL ends in .md
// (such as /docs.md or /docs/installation.md), which is what agents fetch.
func Show(r *web.Request) *web.Response {
	slug, wantsMarkdown := strings.CutSuffix(r.PathValue("slug"), ".md")
	if r.URL.Path == "/docs.md" {
		slug, wantsMarkdown = "", true
	}

	page, ok := docs.Find(slug)
	if !ok {
		return web.Abort(http.StatusNotFound)
	}

	if wantsMarkdown {
		return web.Text(page.Markdown(config.From(r).App.URL)).
			WithHeader("Content-Type", "text/markdown; charset=utf-8")
	}

	head.Merge(r, head.Head{Title: page.Title, Description: page.Description, Type: "article"})

	previous, next := docs.Neighbours(slug)

	return inertia.Render("Docs/Show", inertia.Props{
		"page":     page,
		"previous": previous,
		"next":     next,
	})
}
