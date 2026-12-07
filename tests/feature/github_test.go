package feature_test

import (
	"testing"

	"go.laravel.com/httpclienttest"

	"app/tests"
)

func TestPagesShareTheGitHubStarCount(t *testing.T) {
	client := tests.New(t)
	github := httpclienttest.New(client).
		Respond("api.github.com/repos/alexisbcz/palmframe", httpclienttest.JSON(map[string]int{"stargazers_count": 1234})).
		PreventStrayRequests()

	client.Get("/").AssertOK().AssertProp("githubStars", 1234)
	client.Get("/docs").AssertOK().AssertProp("githubStars", 1234)

	github.AssertSentCount(1)
}

func TestPagesRenderWhenGitHubIsDown(t *testing.T) {
	client := tests.New(t)
	httpclienttest.New(client).
		Respond("api.github.com/*", httpclienttest.Status(503)).
		PreventStrayRequests()

	client.Get("/").AssertOK().AssertProp("githubStars", nil)
}
