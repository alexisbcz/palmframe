package actions

import (
	"context"
	"log/slog"
	"time"

	"go.laravel.com/cache"
	"go.laravel.com/httpclient"
)

const repositoryURL = "https://api.github.com/repos/alexisbcz/palmframe"

type repository struct {
	Stars int `json:"stargazers_count"`
}

// GitHubStars returns the repository's star count, or nil when GitHub can't
// be reached, so a GitHub outage never breaks a page...
func GitHubStars(ctx context.Context) (*int, error) {
	stars, err := cache.Flexible(ctx, "github:stars", time.Hour, 24*time.Hour, fetchStars)
	if err != nil {
		slog.WarnContext(ctx, "fetching GitHub stars failed", "error", err)
		return nil, nil
	}

	return &stars, nil
}

func fetchStars(ctx context.Context) (int, error) {
	repo, err := httpclient.Timeout(3 * time.Second).AcceptJSON().GetJSON[repository](ctx, repositoryURL)
	if err != nil {
		return 0, err
	}

	return repo.Stars, nil
}
