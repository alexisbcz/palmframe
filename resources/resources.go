package resources

import (
	"embed"
	"io/fs"
)

//go:embed views content
var files embed.FS

var Views, _ = fs.Sub(files, "views")

// Docs holds the MDX documentation pages and their meta.json navigation.
var Docs, _ = fs.Sub(files, "content/docs")
