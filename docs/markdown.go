package docs

import (
	"fmt"
	"regexp"
	"strings"
)

var (
	installCommand   = regexp.MustCompile(`^<InstallCommand name="([^"]+)" />$`)
	accordionTrigger = regexp.MustCompile(`^<AccordionTrigger>(.*)</AccordionTrigger>$`)
	mdxOnly          = regexp.MustCompile(`^(import .*|<ComponentPreview .*/>|</?Accordion.*>)$`)
	blankLines       = regexp.MustCompile(`\n{3,}`)
)

// Markdown returns the page as plain Markdown for agents. The MDX components
// the browser renders become the text they stand for, with links on siteURL.
func (p Page) Markdown(siteURL string) string {
	var b strings.Builder
	fmt.Fprintf(&b, "# %s\n\n%s\n\n", p.Title, p.Description)

	inCode := false
	for line := range strings.Lines(p.body) {
		line = strings.TrimRight(line, "\n")
		if strings.HasPrefix(line, "```") {
			inCode = !inCode
		}
		if inCode {
			b.WriteString(line + "\n")
			continue
		}

		switch trimmed := strings.TrimSpace(line); {
		case mdxOnly.MatchString(trimmed):
		case installCommand.MatchString(trimmed):
			name := installCommand.FindStringSubmatch(trimmed)[1]
			fmt.Fprintf(&b, "```bash\nnpx shadcn@latest add %s/r/%s.json\n```\n", siteURL, name)
		case accordionTrigger.MatchString(trimmed):
			fmt.Fprintf(&b, "### %s\n", accordionTrigger.FindStringSubmatch(trimmed)[1])
		case trimmed == "<ComponentsList />":
			for _, component := range Components() {
				fmt.Fprintf(&b, "- [%s](%s%s.md): %s\n", component.Title, siteURL, component.URL, component.Description)
			}
		default:
			b.WriteString(line + "\n")
		}
	}

	return strings.TrimSpace(blankLines.ReplaceAllString(b.String(), "\n\n")) + "\n"
}

// Components returns the page of every registry component.
func Components() []Page {
	var components []Page
	for _, page := range All() {
		if strings.HasPrefix(page.Slug, "components/") {
			components = append(components, page)
		}
	}

	return components
}
