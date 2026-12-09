// Check the prerendered App Router output without a server or external credentials.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { siteUrl } from "../const/profile.ts";
import { allProjects, projectCover, projectDefaultMode, projectPath } from "../const/works.ts";
import { portfolioHref } from "../utils/portfolioLinks.ts";

const output = join(process.argv[2] ?? ".next", "server", "app");
const read = (file) => readFileSync(join(output, file), "utf8");
const canonical = (path) => new URL(path, siteUrl).href;
const paths = [
  "/",
  "/projects",
  ...allProjects.map((p) => projectPath(p.slug)),
];
const sitemap = [
  ...read("sitemap.xml.body").matchAll(/<loc>([^<]+)<\/loc>/g),
].map((match) => match[1]);
assert.deepEqual(
  sitemap.sort(),
  paths.map(canonical).sort(),
  "Sitemap and catalogue differ",
);
assert.equal(new Set(sitemap).size, sitemap.length, "Duplicate canonical URL");
assert(
  read("robots.txt.body").includes(`Sitemap: ${canonical("/sitemap.xml")}`),
);

const titles = new Set();
const descriptions = new Set();
const directory = read("projects.html");
for (const path of paths) {
  const html = read(path === "/" ? "index.html" : path.slice(1) + ".html");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const meta = new Map(
    [
      ...html.matchAll(
        /<meta (?:name|property)="([^"]+)" content="([^"]*)"\s*\/?\s*>/g,
      ),
    ].map(([, key, value]) => [key, value]),
  );
  const description = meta.get("description");
  assert(title && description, `${path}: missing title or description`);
  assert(
    !titles.has(title) && !descriptions.has(description),
    `${path}: duplicate metadata`,
  );
  titles.add(title);
  descriptions.add(description);
  const links = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  assert.equal(links.length, 1, path);
  assert.equal(new URL(links[0][1]).href, canonical(path), path);
  assert.equal(new URL(meta.get("og:url")).href, canonical(path), path);
  assert.equal(meta.get("twitter:card"), "summary_large_image", path);
  assert.equal(meta.get("robots"), "index, follow", path);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, path);
  for (const field of ["og:image", "twitter:image"]) {
    const image = new URL(meta.get(field));
    assert.equal(image.origin, siteUrl, path);
    assert(
      existsSync(join("public", image.pathname)) ||
        existsSync(join(output, image.pathname + ".body")),
      `${path}: missing preview ${image.pathname}`,
    );
  }

  const script = html.match(
    /<script type="application\/ld\+json">([^<]+)<\/script>/,
  );
  assert(script, `${path}: missing JSON-LD`);
  const data = JSON.parse(script[1]);
  assert.equal(data["@context"], "https://schema.org");
  const types = new Set(data["@graph"].map((node) => node["@type"]));
  const expected =
    path === "/"
      ? "ProfilePage"
      : path === "/projects"
        ? "CollectionPage"
        : "SoftwareSourceCode";
  assert(types.has(expected), `${path}: missing ${expected}`);

  const project = allProjects.find((p) => projectPath(p.slug) === path);
  const mode = project ? projectDefaultMode(project.slug) : "dev";
  if (path !== "/") {
    const trail = ["/", "/projects", ...(project ? [path] : [])];
    const breadcrumb = data["@graph"].find(
      (node) => node["@type"] === "BreadcrumbList",
    );
    assert.deepEqual(
      breadcrumb?.itemListElement.map((item) => item.item),
      trail.map(canonical),
      path,
    );
    const navigation = html.match(/<nav aria-label="Breadcrumb">(.*?)<\/nav>/s)?.[1];
    assert(navigation?.includes('aria-current="page"'), path);
    assert.deepEqual(
      [...navigation.matchAll(/href="([^"]+)"/g)].map((match) => match[1]),
      trail.slice(0, -1).map((parent) => portfolioHref(parent, mode)),
      path,
    );
  }
  if (project) {
    assert(
      directory.includes(`href="${portfolioHref(path, "dev", mode)}"`),
      `${path}: missing directory link`,
    );
    const gallery = html.match(/<figure aria-label="Project images".*?<\/figure>/s)?.[0];
    assert(gallery, `${path}: missing gallery`);
    assert.doesNotMatch(gallery, /<a\b/, `${path}: gallery images must stay inline`);
    const sources = [...gallery.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map(([, src]) => {
      const url = new URL(src, siteUrl);
      return url.searchParams.get("url") ?? url.pathname;
    });
    const cover = projectCover(project.slug);
    const slides = project.images.concat(project.additionalImages ?? []).map(({ src }) => src);
    if (project.coverAlt) slides.unshift(cover);
    assert.deepEqual(sources, slides.length > 1 ? [cover, ...slides] : [cover], path);
    for (const slug of project.related) {
      const related = projectPath(slug);
      const href = portfolioHref(related, mode, projectDefaultMode(slug));
      assert(
        paths.includes(related) && html.includes(`href="${href}"`),
        `${path}: invalid related project ${slug}`,
      );
    }
  }
}
console.log(
  `Verified ${paths.length} canonical pages, their metadata, structured data, social images, links and sitemap.`,
);
