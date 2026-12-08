package services

import (
	"context"

	laravel "go.laravel.com"
	"go.laravel.com/config"
)

type Services struct {
	Cossistant Cossistant
}

// Cossistant is the support chat widget on every page.
type Cossistant struct {
	// PublicKey is browser-safe; the widget stays off when it is empty.
	PublicKey string
}

func New(env *config.Env, app *laravel.App) Services {
	return Services{
		Cossistant: Cossistant{PublicKey: env.String("COSSISTANT_API_KEY", "")},
	}
}

func From(ctx context.Context) *Services {
	return laravel.ServicesOf[*Services](ctx)
}
