import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Loja Patrile', () => {
  test('abre a home com hero e categorias', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Armarinho e papelaria');
    await expect(
      page.locator('#vitrine').getByRole('heading', { level: 3, name: 'Armarinho e aviamentos' }),
    ).toBeVisible();
    await expect(
      page.locator('#vitrine').getByRole('heading', { level: 3, name: 'Papelaria' }),
    ).toBeVisible();
    await expect(
      page.locator('#vitrine').getByRole('heading', { level: 3, name: 'Material de escritório' }),
    ).toBeVisible();
  });

  test('CTA de rota e telefone apontam para o lugar certo', async ({ page }) => {
    await page.goto('/');

    const rota = page.locator('.hero').getByRole('link', { name: /Como chegar/ });
    const href = await rota.getAttribute('href');
    expect(href).toContain('google.com/maps/dir');
    expect(href).toContain('Rafael%20Tobias');

    const tel = page.locator(`a[href="tel:+551935834330"]`).first();
    await expect(tel).toBeAttached();
  });

  test('mobile 390px: menu abre, fecha com Esc e a página passa no axe', async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const botao = page.locator('[data-menu]');
    await botao.click();
    await expect(botao).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('[data-nav]')).toHaveAttribute('data-aberto', '');
    await expect(page.locator('#nav-principal a[href="#vitrine"]')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(botao).toHaveAttribute('aria-expanded', 'false');

    const altura = await page.evaluate(() => document.body.scrollHeight);
    for (let topo = 0; topo < altura; topo += 800) {
      await page.evaluate((y) => window.scrollTo(0, y), topo);
      await page.waitForTimeout(50);
    }
    await page.waitForTimeout(700);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    const resultado = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(resultado.violations).toEqual([]);
  });

  test('não tem violações de acessibilidade (axe WCAG 2.x A/AA)', async ({ page }) => {
    await page.goto('/');

    // Revela a página antes de medir: o fade-in tem opacidade parcial e é transitório.
    const altura = await page.evaluate(() => document.body.scrollHeight);
    for (let topo = 0; topo < altura; topo += 500) {
      await page.evaluate((y) => window.scrollTo(0, y), topo);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(700);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    const resultado = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(resultado.violations).toEqual([]);
  });
});
