package bootstrap

import (
	laravel "go.laravel.com"
	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/db"
	"go.laravel.com/db/postgres"
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	"app/actions"
	"app/commands"
	"app/database/migrations"
	"app/database/schema"
	"app/database/seeders"
	"app/docs"
	"app/jobs"
	"app/listeners"
	"app/models"
	"app/resources"
	"app/routes"
	"app/services"
)

func Options() laravel.Options {
	return laravel.Options{
		Routes: laravel.Routes{
			Web:      routes.Web,
			API:      routes.API,
			Channels: routes.Channels,
			Health:   "/up",
		},
		Middleware: func(m *laravel.Middleware, cfg *config.Config) {
			// Production sits behind Caddy on the same machine.
			m.Proxies = []string{"127.0.0.1", "::1"}

			m.Web.Append(auth.Session[models.User]{})

			m.Web.Append(inertia.Middleware{
				Share:     share,
				ErrorPage: "Error",
			})
		},
		Views: resources.Views,
		Head: head.Config{
			Defaults: head.Head{
				Description: "A starter kit for building and publishing your own shadcn registry components.",
				Canonical:   head.CurrentURL(),
				Type:        "website",
				SiteName:    "Palmframe",
				TwitterCard: "summary_large_image",
			},
		},

		Drivers:    []db.Driver{postgres.Driver},
		Migrations: migrations.All,
		Schema:     schema.Dumps,
		Seeders:    seeders.All,

		Commands:  commands.All,
		Schedule:  commands.Schedule,
		Listeners: listeners.All,
		Jobs:      jobs.All,

		Services: laravel.BuildServices(services.New),
	}
}

func share(r *web.Request) (inertia.Props, error) {
	return inertia.Props{
		"name":          config.From(r).App.Name,
		"url":           config.From(r).App.URL,
		"status":        r.Session().Get("status"),
		"docs":          docs.Sections(),
		"githubStars":   inertia.Lazy(actions.GitHubStars),
		"cossistantKey": services.From(r).Cossistant.PublicKey,
	}, nil
}
