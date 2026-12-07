package sitemap

import (
	"encoding/xml"
	"fmt"
	"strings"

	"go.laravel.com/config"
	"go.laravel.com/web"

	"app/docs"
)

func Show(r *web.Request) *web.Response {
	base := config.From(r).App.URL

	var b strings.Builder
	b.WriteString(xml.Header + `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` + "\n")
	for _, path := range append([]string{"/"}, urls()...) {
		fmt.Fprintf(&b, "  <url><loc>%s%s</loc></url>\n", base, path)
	}
	b.WriteString("</urlset>\n")

	return web.Text(b.String()).WithHeader("Content-Type", "application/xml; charset=utf-8")
}

func urls() []string {
	var paths []string
	for _, page := range docs.All() {
		paths = append(paths, page.URL)
	}

	return paths
}
