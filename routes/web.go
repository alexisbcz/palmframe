package routes

import (
	"net/http"

	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/docs"
	"app/handlers/home"
	"app/handlers/llms"
	"app/handlers/llms/full"
	"app/handlers/sitemap"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", home.Show).Name("home")

	route.Get("/docs", docs.Show).Name("docs")
	route.Get("/docs.md", docs.Show)
	route.Get("/docs/{slug...}", docs.Show).Name("docs.show")

	route.Get("/llms.txt", llms.Show)
	route.Get("/llms-full.txt", full.Show)
	route.Get("/sitemap.xml", sitemap.Show)

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
