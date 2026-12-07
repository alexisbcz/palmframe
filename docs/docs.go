// Package docs indexes the MDX documentation in resources/content/docs, so Go
// can route pages, set their head metadata and serve them as Markdown to
// agents, while the browser renders the same files through Vite.
package docs

import (
	"bufio"
	"encoding/json"
	"fmt"
	"io/fs"
	"regexp"
	"strings"

	"app/resources"
)

type Page struct {
	Slug        string `json:"slug"`
	Title       string `json:"title"`
	Description string `json:"description"`
	URL         string `json:"url"`
	Markdown    string `json:"-"`
}

type Section struct {
	Title string `json:"title"`
	Pages []Page `json:"pages"`
}

var sections = mustLoad(resources.Docs)

// Sections returns the documentation navigation, in the order meta.json lists it.
func Sections() []Section {
	return sections
}

// Find returns the page at the given slug, such as "" or "components/your-component".
func Find(slug string) (Page, bool) {
	for _, page := range All() {
		if page.Slug == slug {
			return page, true
		}
	}

	return Page{}, false
}

// All returns every page in navigation order.
func All() []Page {
	var pages []Page
	for _, section := range sections {
		pages = append(pages, section.Pages...)
	}

	return pages
}

// Neighbours returns the pages before and after slug in navigation order.
func Neighbours(slug string) (previous, next *Page) {
	pages := All()
	for i, page := range pages {
		if page.Slug != slug {
			continue
		}
		if i > 0 {
			previous = &pages[i-1]
		}
		if i < len(pages)-1 {
			next = &pages[i+1]
		}
	}

	return previous, next
}

func mustLoad(files fs.FS) []Section {
	sections, err := load(files)
	if err != nil {
		panic(fmt.Sprintf("docs: %v", err))
	}

	return sections
}

func load(files fs.FS) ([]Section, error) {
	raw, err := fs.ReadFile(files, "meta.json")
	if err != nil {
		return nil, err
	}

	var meta struct {
		Sections []struct {
			Title string   `json:"title"`
			Pages []string `json:"pages"`
		} `json:"sections"`
	}
	if err := json.Unmarshal(raw, &meta); err != nil {
		return nil, fmt.Errorf("meta.json: %w", err)
	}

	sections := make([]Section, 0, len(meta.Sections))
	for _, s := range meta.Sections {
		section := Section{Title: s.Title}
		for _, file := range s.Pages {
			page, err := parse(files, file)
			if err != nil {
				return nil, err
			}
			section.Pages = append(section.Pages, page)
		}
		sections = append(sections, section)
	}

	return sections, nil
}

func parse(files fs.FS, file string) (Page, error) {
	raw, err := fs.ReadFile(files, file+".mdx")
	if err != nil {
		return Page{}, err
	}

	front, body, ok := strings.Cut(strings.TrimPrefix(string(raw), "---\n"), "\n---\n")
	if !ok || !strings.HasPrefix(string(raw), "---\n") {
		return Page{}, fmt.Errorf("%s.mdx: missing frontmatter", file)
	}

	slug := strings.TrimSuffix(strings.TrimSuffix(file, "index"), "/")
	page := Page{Slug: slug, URL: strings.TrimSuffix("/docs/"+slug, "/"), Markdown: markdown(body)}

	scanner := bufio.NewScanner(strings.NewReader(front))
	for scanner.Scan() {
		key, value, _ := strings.Cut(scanner.Text(), ":")
		value = strings.Trim(strings.TrimSpace(value), `"'`)
		switch strings.TrimSpace(key) {
		case "title":
			page.Title = value
		case "description":
			page.Description = value
		}
	}
	if page.Title == "" {
		return Page{}, fmt.Errorf("%s.mdx: missing title", file)
	}

	return page, nil
}

var importLine = regexp.MustCompile(`(?m)^import .*\n`)

// markdown strips the MDX-only import statements so agents read plain Markdown.
func markdown(body string) string {
	return strings.TrimSpace(importLine.ReplaceAllString(body, "")) + "\n"
}
