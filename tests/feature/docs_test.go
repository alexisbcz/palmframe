package feature_test

import (
	"testing"

	"go.laravel.com/httpclienttest"

	"app/tests"
)

func TestTheHomePageRenders(t *testing.T) {
	client := tests.New(t)
	httpclienttest.New(client).PreventStrayRequests()

	client.Get("/").AssertOK().AssertInertia("Home")
}

func TestADocsPageRendersWithItsNeighbours(t *testing.T) {
	client := tests.New(t)
	httpclienttest.New(client).PreventStrayRequests()

	client.Get("/docs/installation").
		AssertOK().
		AssertInertia("Docs/Show").
		AssertProp("page.title", "Installation").
		AssertProp("previous.url", "/docs").
		AssertProp("next.url", "/docs/theming")
}

func TestADocsPageIsServedAsMarkdown(t *testing.T) {
	client := tests.New(t)
	httpclienttest.New(client).PreventStrayRequests()

	client.Get("/docs/installation.md").AssertOK().AssertHeader("Content-Type", "text/markdown; charset=utf-8")
	client.Get("/docs.md").AssertOK()
}

func TestAnUnknownDocsPageIsNotFound(t *testing.T) {
	client := tests.New(t)
	httpclienttest.New(client).PreventStrayRequests()

	client.Get("/docs/missing").AssertNotFound()
}

func TestLLMsTxtListsEveryDocsPage(t *testing.T) {
	client := tests.New(t)
	httpclienttest.New(client).PreventStrayRequests()

	client.Get("/llms.txt").
		AssertOK().
		AssertSee("## How to add a component").
		AssertSee("/docs/components/inset-card.md").
		AssertSee("/llms-full.txt")
}

func TestMarkdownPagesTurnMDXComponentsIntoMarkdown(t *testing.T) {
	client := tests.New(t)
	httpclienttest.New(client).PreventStrayRequests()

	client.Get("/docs/components/inset-card.md").
		AssertOK().
		AssertSee("npx shadcn@latest add").
		AssertSee(`import { InsetCard } from "@/components/ui/inset-card";`).
		AssertDontSee("<InstallCommand").
		AssertDontSee("<ComponentPreview")

	client.Get("/docs/components.md").AssertSee("[Inset Card]")
}
