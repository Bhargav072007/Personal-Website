// Optional integration suite. Run against npm run preview on port 4193 with Chrome and playwright-core installed.
const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    await Promise.all(
      (process.env.TABLETS
        ? [
            [768, 1024],
            [1024, 768],
          ]
        : [
            [390, 850],
            [1440, 850],
          ]
      ).map(async ([width, height]) => {
        const touch = width < 1440;
        const p = await b.newPage({
          viewport: { width, height },
          hasTouch: touch,
          isMobile: touch,
        });
        p.setDefaultTimeout(7500);
        p.on("pageerror", (e) => {
          process.exitCode = 1;
          console.error("ERROR", width, e.message);
        });
        const base = process.env.PREVIEW_URL || "http://127.0.0.1:4193/",
          go = async (path = "", mode = "dusk") => {
            await p.goto(base + "?mode=" + mode + "#/" + path);
            await p.waitForTimeout(300);
          };
        const el = (s) => p.locator(s),
          btn = (name) => p.getByRole("button", { name, exact: true }),
          click = async (l) => (touch ? l.tap() : l.click()),
          test = async (name, fn) => {
            try {
              await fn();
              console.log("PASS", width, name);
            } catch (e) {
              process.exitCode = 1;
              console.log(
                "FAIL",
                width,
                name,
                e.message.slice(0, 310),
                e.message.slice(-175),
              );
              await p.keyboard.press("Escape");
            }
          };
        const valid = async (loc) => {
          await loc.waitFor();
          assert(
            await loc.evaluate(async (i) => {
              await i.decode();
              return i.naturalWidth > 0 && i.getBoundingClientRect().width > 0;
            }),
          );
        };
        await test("welcome", async () => {
          await p.goto(base);
          await click(btn("Stay with Classic"));
          await p.reload();
          await el(".editionLink").waitFor();
          assert(!(await el("dialog[open]").count()));
          await click(el(".editionLink"));
          await btn("Open menu").waitFor();
        });
        await test("stale index", async () => {
          await go("creations/setmind");
          await click(btn("Show image 6"));
          await click(el('nav[aria-label="More projects"] a').last());
          await p.waitForURL(/crishirt/);
          await valid(el("#gallery figure > div > img"));
          assert(
            (
              await el("#gallery figure > div > img").getAttribute("src")
            ).includes("crishirt-1"),
          );
          await valid(el(".projectPhoto img"));
        });
        for (const s of [
          "crishirt",
          "setmind",
          "quantum-assisted-assurance",
          "arogi-foundation",
          "aviationai",
          "arogi-mun-26",
        ])
          await test(s + " gallery", async () => {
            await go("creations/" + s);
            const thumbs = el('[aria-label^="Show image "]');
            await thumbs.first().waitFor();
            for (const t of await thumbs.all()) {
              await click(t);
              await valid(el("#gallery figure > div > img"));
            }
            await click(btn("Next image"));
            await click(btn("Previous image"));
            await click(btn("Expand image"));
            await click(btn("Next enlarged image"));
            await click(btn("Previous enlarged image"));
            await p.keyboard.press("ArrowRight");
            await valid(el("dialog[open] img"));
            await p.waitForTimeout(540);
            await click(btn("Close enlarged image"));
            assert.equal(await el("dialog[open]").count(), 0);
            await click(btn("Expand image"));
            await p.keyboard.press("Escape");
            await el("dialog[open]").waitFor({ state: "hidden" });
            await click(btn("Expand image"));
            await p.mouse.click(1, 1);
            await el("dialog[open]").waitFor({ state: "hidden" });
          });
        await test("classic cards", async () => {
          await go("creations", "classic");
          let cards = el("#projects [aria-haspopup=dialog]");
          await cards.first().waitFor();
          assert.equal(await cards.count(), 7);
          for (const c of await cards.all()) {
            await click(c);
            await valid(el("dialog[open] img"));
            if (await btn("Next image").count()) {
              await click(btn("Next image"));
              await p.waitForTimeout(400);
              await valid(el("dialog[open] img").last());
              await click(btn("Previous image"));
            }
            await click(btn("Close project"));
            assert.equal(await el("dialog[open]").count(), 0);
          }
          await cards.last().press("Enter");
          await btn("Close project").waitFor();
          await p.keyboard.press("Escape");
          await el("dialog[open]").waitFor({ state: "hidden" });
        });
        for (const mode of ["classic", "dusk"])
          await test(mode + " nav", async () => {
            await go("about", mode);
            if (mode === "classic") {
              await click(btn("Switch to dark mode"));
              await click(btn("Switch to light mode"));
            } else {
              assert.equal(await el("html").getAttribute("data-brand-theme"), "dark");
              assert.equal(await el('button[aria-label^="Switch to"]').count(), 0);
            }
            if (width < 768 || mode === "dusk") {
              await click(btn("Open menu"));
              await p.keyboard.press("Escape");
              await click(btn("Open menu"));
              await click(
                el(
                  ':is(#mobile-menu,.classicMenu) a[href="#/contact"]:visible',
                ),
              );
            } else {
              await click(el('.classicNavLinks a[href="#/contact"]'));
            }
            await p.waitForURL(/contact/);
            await click(el(".editionLink"));
            await p.waitForURL(mode === "dusk" ? /mode=classic/ : /mode=dusk/);
          });
        await test("home", async () => {
          await go();
          await click(btn("Explore my work"));
          await p.waitForTimeout(1600);
          for (const label of ["Photonics", "Sound", "Aviation"]) {
            await click(btn(label));
            await el("#featured canvas").waitFor();
            await click(el('#featured [aria-label="Pause animation"]'));
            await click(el('#featured [aria-label="Play animation"]'));
          }
          let links = new Set();
          for (let i = 0; i < 7; i++) {
            links.add(await el(".showcase .jump").getAttribute("href"));
            await click(btn("Next project"));
          }
          assert.equal(links.size, 7);
          await click(btn("Previous project"));
        });
        await test("verres", async () => {
          await go("creations/verres");
          const tabs = el("[aria-controls=finding-panel]");
          await tabs.first().waitFor();
          assert.equal(await tabs.count(), 7);
          for (const t of await tabs.all()) {
            assert(
              await t.evaluate(
                (item) => item.offsetWidth <= item.parentElement.clientWidth,
              ),
            );
            await click(t);
            assert.equal(await t.getAttribute("aria-selected"), "true");
            assert(await el("#finding-panel").isVisible());
          }
        });
        await test("mixer", async () => {
          await go("creations/setmind");
          await click(btn("Play transition"));
          await el("input[type=range]").first().press("End");
          assert.equal(
            await el("input[type=range]").first().inputValue(),
            "32",
          );
        });
        await test("study", async () => {
          await go("research");
          await click(el('a[href="#/research#study"]').first());
          await click(btn("Plan view"));
          await click(btn("Isolate failures"));
          for (const t of await el('button[aria-label^="Encounter "]').all()) {
            await click(t);
            assert.equal(await t.getAttribute("aria-pressed"), "true");
          }
          await click(el('a[href*="research?state="]').first());
          await p.waitForURL(/state=/);
          await click(btn("Play"));
          await click(btn("Pause"));
          await click(btn("Jump to closest"));
          for (const t of await el(
            '[aria-label="Preset examples"] button',
          ).all()) {
            await click(t);
            assert.equal(await t.getAttribute("aria-pressed"), "true");
          }
          assert.equal(await el("[role=grid] button").count(), 256);
          await click(el("[role=grid] button").first());
          await p.keyboard.press("ArrowRight");
          assert.equal(
            await el("[role=grid] button").nth(1).getAttribute("aria-selected"),
            "true",
          );
          for (const l of [
            "Prepare",
            "Encode",
            "CZ 0–1",
            "CZ 1–2",
            "Read out",
          ]) {
            await click(btn(l));
            assert.equal(await btn(l).getAttribute("aria-pressed"), "true");
          }
          for (const id of ["proposal", "photonics"]) {
            await click(el("#" + id + " summary"));
            assert(await el("#" + id).evaluate((t) => t.open));
          }
        });
        for (const path of [
          "setmind",
          "crishirt",
          "verres",
          "arogi-foundation",
        ])
          await test(path + " demo", async () => {
            await go("creations/" + path);
            await click(el('[aria-label^="Play video:"]'));
            await el("iframe").waitFor();
            assert.match(
              await el("iframe").getAttribute("src"),
              /^https:\/\/www\.youtube-nocookie\.com\/embed\//,
            );
            await click(btn("Close video"));
            assert.equal(await el("iframe").count(), 0);
          });
        await p.close();
      }),
    );
  } finally {
    await b.close();
  }
})();
