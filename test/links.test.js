import test from "node:test";
import assert from "node:assert/strict";
import {countBy, customSlugError, normaliseUrl, randomSlug, shortLink, slugOf} from "../src/lib/links.js";

test("random endings match what the database accepts and don't repeat", () => {
  const slugs = Array.from({length: 2000}, () => randomSlug());
  assert.ok(slugs.every((s) => /^[a-z0-9]{7}$/.test(s)));
  assert.equal(new Set(slugs).size, slugs.length);
});

test("web addresses get a scheme", () => {
  assert.equal(normaliseUrl("example.com/a?b=1"), "https://example.com/a?b=1");
  assert.equal(normaliseUrl(" http://example.com "), "http://example.com/");
  assert.equal(normaliseUrl("example.com:8080/x"), "https://example.com:8080/x");
});

test("anything that is not a web address is refused", () => {
  for (const bad of ["", null, "hello", "javascript:alert(1)", "data:text/html,x", "ftp://example.com", "http://"]) {
    assert.equal(normaliseUrl(bad), null, String(bad));
  }
});

test("custom endings", () => {
  assert.equal(customSlugError(""), null);
  assert.equal(customSlugError("my-talk_26"), null);
  assert.ok(customSlugError("ab"));
  assert.ok(customSlugError("a/b/c"));
  assert.ok(customSlugError("Dashboard"));
});

test("short links use this site and prefer the custom ending", () => {
  assert.equal(slugOf({short_url: "abc1234", custom_url: null}), "abc1234");
  assert.equal(shortLink({short_url: "abc1234", custom_url: "talk"}, "https://s.io"), "https://s.io/talk");
});

test("counts are sorted, with gaps labelled", () => {
  assert.deepEqual(countBy([{c: "Delhi"}, {c: null}, {c: "Delhi"}], "c"), [["Delhi", 2], ["Unknown", 1]]);
  assert.deepEqual(countBy(null, "c"), []);
});
