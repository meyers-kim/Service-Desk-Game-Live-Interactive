import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

test("all fifteen cases have complete German and French text", async () => {
  const game = await readFile(new URL("../public/game.js", import.meta.url), "utf8");
  const gameContext = {};
  vm.runInNewContext(game.slice(0, game.indexOf("    const TOTAL =")) + "\nglobalThis.requests = REQUESTS;", gameContext);
  const translations = await readFile(new URL("../public/i18n.js", import.meta.url), "utf8");
  const translationContext = { window: {} };
  vm.runInNewContext(translations.slice(0, translations.indexOf("(function () {")), translationContext);

  const originals = gameContext.requests;
  assert.equal(originals.length, 15);
  for (const language of ["de", "fr"]) {
    const locale = translationContext.window.AD_I18N[language];
    assert.equal(locale.cases.length, originals.length, language);
    assert.equal(locale.rules.length, 4, language);
    locale.cases.forEach((card, index) => {
      assert.equal(card.length, 6, `${language} case ${index + 1}`);
      assert.equal(card[3].length, originals[index].chips.length, `${language} chips for case ${index + 1}`);
      assert.ok(card.every((field) => Array.isArray(field) ? field.every(Boolean) : typeof field === "string" && field.trim()), `${language} case ${index + 1} has no empty text`);
      for (const [field, original] of [[card[2], originals[index].title], [card[4], originals[index].say], [card[5], originals[index].why]]) {
        assert.notEqual(field, original, `${language} case ${index + 1} is translated`);
      }
    });
  }
});
