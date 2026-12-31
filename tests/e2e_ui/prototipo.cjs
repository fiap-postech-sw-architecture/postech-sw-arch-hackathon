// Somente a interface local. As provas da aplicação são separadas.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const url = pathToFileURL(path.resolve(__dirname, '../../docs/prototipos/fiap-x.html')).href;

async function run(browser, id, width, hash, exercise) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, offline: true });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(24000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url + hash);
    const at = selector => page.locator(selector);
    const click = selector => at(selector).click();
    const check = async (selector, regex) => {
      await at(selector).waitFor();
      assert.match(await at(selector).innerText(), regex);
    };
    async function choose(title) {
      await click('#fx-library');
      assert.equal(await at('#library .video').count(), 21);
      await at('#search').fill(title);
      await click('#library .video:visible');
      await check('#fx-title', new RegExp(title));
    }
    async function snap() {
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.screenshot({ path: path.join(__dirname, 'screenshots', id + '.png'), fullPage: true });
    }
    await exercise({ page, at, click, check, choose, snap });
    assert.deepEqual(errors, []);
    console.log(id, 'OK');
  } finally {
    await context.close();
  }
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  console.log('Playwright', require('playwright/package.json').version, 'Chromium', browser.version());
  try {
    const test = (...args) => run(browser, ...args);
    const results = await Promise.allSettled([
      test('01-aula', 1280, '', async ({ at, click, check, snap }) => {
        await check('#fx-count', /2\.400/);
        await check('#fx-size', /3,6/);
        assert(await at('#fx-upgrade').isHidden());
        await click('#fx-one');
        await check('#fx-count', /7\.200/);
        await check('#fx-size', /10,8/);
        assert(await at('#submit').isDisabled());
        await snap();
        for (const plan of ['pro', 'max']) {
          await click('#fx-upgrade a');
          await check('#planos', /29,90/);
          await check('#planos', /59,90/);
          await click('#planos a[href="#em-breve/' + plan + '"]');
          await check('#breve', /Em breve/);
          await check('#plano', new RegExp(plan, 'i'));
          await click('#breve a[href="#extracao"]');
          assert.equal(await at('#fx-ratio').inputValue(), '1');
        }
        await click('#fx-adjust');
        assert.equal(await at('#fx-ratio').inputValue(), '1/3');
        assert(await at('#fx-upgrade').isHidden());
        assert(await at('#submit').isEnabled());
      }),
      test('02-lance', 390, '', async ({ at, click, choose, check, snap }) => {
        await click('#fx-clip15');
        await click('#fx-every');
        await check('#fx-count', /900/);
        await choose('Barcos na enseada');
        await click('#fx-every');
        await check('#fx-count', /225/);
        await at('#fx-ratio').fill('16');
        assert(await at('#submit').isDisabled());
        await snap();
        await choose('Farol da ilha');
        await click('#fx-middle');
        await check('#fx-count', /^1\b/);
        await at('#fx-third').press('Enter');
        await check('#fx-count', /^1\b/);
        assert.equal(await at('#fx-ratio').inputValue(), '1/3');
      }),
      test('03-celular', 1280, '#variavel', async ({ at, click, check, snap }) => {
        await check('#fx-count', /^1\b/);
        await check('#fx-skipped', /1 captura pulada/);
        await click('#fx-every');
        await check('#fx-count', /^2\b/);
        await check('#fx-skipped', /2 capturas puladas/);
        await click('#submit');
        await at('#download').waitFor();
        await check('#order-skipped', /2 capturas puladas/);
        await snap();
      }),
      test('04-retomada', 390, '', async ({ page, at, click, choose, snap }) => {
        await choose('Metrô de madrugada');
        // A retomada dura menos de um segundo. Manter os timers da UI ativos e
        // controlar o instante observado evita perder essa etapa em máquinas lentas.
        const sent = Date.now();
        await page.clock.setFixedTime(new Date(sent));
        await click('#submit');
        for (const [elapsed, stage] of [[1500, 'Reconectando'], [2700, 'Retomando envio']]) {
          await page.clock.setFixedTime(new Date(sent + elapsed));
          await at('#current-stage').filter({ hasText: stage }).waitFor();
        }
        await click('#close-status');
        await click('#orders-link');
        await click('#history [data-id="104"] .action-status');
        await page.clock.setFixedTime(new Date(sent + 15000));
        await at('#download').waitFor();
        await snap();
      }),
      test('05-plantao', 1280, '', async ({ at, click, check, snap }) => {
        await click('#orders-link');
        await click('#history [data-id="101"] .action-status');
        await check('#current-stage', /Expirado/i);
        assert(await at('#download').isHidden());
        await click('#close-status');
        await click('#history [data-id="102"] .action-status');
        await check('#current-stage', /Falhou/);
        await snap();
        await click('#retry');
        assert(await at('#submit').isDisabled());
        await click('#fx-adjust');
        await click('#submit');
        await click('#close-status');
        await click('#orders-link');
        await check('#history [data-id="102"]', /Falhou/);
        assert(await at('#history [data-id="104"]').isVisible());
      }),
      test('06-rodada', 1280, '', async ({ page, at, click, choose, check, snap }) => {
        await choose('Pinheiros no outono');
        for (const option of ['#fx-one', '#fx-third']) {
          if (option === '#fx-third') await click('#new-link');
          await click(option);
          await click('#submit');
          await click('#close-status');
        }
        await click('#orders-link');
        await page.reload();
        for (const [id, count] of [[104, 3], [105, 1]]) {
          await click('#history [data-id="' + id + '"] .action-status');
          await at('#download').waitFor();
          await check('#order-details', new RegExp('Imagens no ZIP\\s*' + count + '\\b'));
          const ready = page.waitForEvent('download');
          await click('#download');
          const zip = await ready;
          assert.equal(await zip.failure(), null);
          assert.match(zip.suggestedFilename(), /\.zip$/i);
          if (process.env.ZIP_DIR) await zip.saveAs(path.join(process.env.ZIP_DIR, id + '.zip'));
          await click('#close-status');
        }
        await snap();
      })
    ]);
    for (const result of results) {
      if (result.status === 'rejected') {
        console.error(result.reason);
        process.exitCode = 1;
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
