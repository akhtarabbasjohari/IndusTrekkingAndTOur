const fs = require("fs");

const page = "src/app/page.tsx";
const css = "src/app/globals.css";
const hero = "src/components/hero/Hero.tsx";

for (const f of [page, css, hero]) {
  if (!fs.existsSync(f)) throw new Error("Missing file: " + f);
}

let p = fs.readFileSync(page, "utf8");
let c = fs.readFileSync(css, "utf8");
let h = fs.readFileSync(hero, "utf8");

if (!h.includes("<TrustSection />") ||
    !h.includes("EXPLORE YOUR OPTIONS")) {
  throw new Error("Homepage section structure differs. No changes made.");
}

const mains = [...p.matchAll(/<main\b[^>]*>/g)];

if (mains.length !== 1) {
  throw new Error("Expected exactly one main element. No changes made.");
}

let opening = mains[0][0];

if (!opening.includes('indus-home-sections')) {
  if (/className=["'][^"']*["']/.test(opening)) {
    opening = opening.replace(
      /className=(["'])(.*?)\1/,
      (match, quote, value) =>
        `className=${quote}${value} indus-home-sections${quote}`
    );
  } else if (/className=\{/.test(opening)) {
    throw new Error("Dynamic main class found. No changes made.");
  } else {
    opening = opening.replace("<main", '<main className="indus-home-sections"');
  }
  p = p.replace(mains[0][0], opening);
}

const marker = "/* INDUS HOMEPAGE SECTION GAP */";

if (!c.includes(marker)) {
  c += `

${marker}
.indus-home-sections > section + section {
  margin-block-start: 48px;
}

@media (max-width: 700px) {
  .indus-home-sections > section + section {
    margin-block-start: 32px;
  }
}
`;
}

fs.copyFileSync(page, page + ".before-section-gap");
fs.copyFileSync(css, css + ".before-section-gap");

fs.writeFileSync(page, p, "utf8");
fs.writeFileSync(css, c, "utf8");

console.log("SUCCESS: Equal homepage section gaps applied.");
console.log("Desktop: 48px");
console.log("Mobile: 32px");
console.log("Internal section padding unchanged.");
