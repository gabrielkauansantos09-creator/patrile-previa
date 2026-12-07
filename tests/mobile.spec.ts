import { test, expect } from '@playwright/test';

const larguras = [320, 360, 390, 430, 768];

for (const largura of larguras) {
  test(`layout mobile: nada estoura a tela em ${largura}px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 820 });
    await page.goto('/');

    const medida = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));

    expect(medida.scroll).toBeLessThanOrEqual(medida.client + 1);
  });
}

test('320px: o título do hero cabe inteiro na tela', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto('/');

  const caixa = await page.locator('.hero__conteudo').boundingBox();
  expect(caixa).not.toBeNull();
  expect(caixa?.x ?? -1).toBeGreaterThanOrEqual(0);
  expect((caixa?.x ?? 0) + (caixa?.width ?? 0)).toBeLessThanOrEqual(320);
});

test('galeria vira carrossel deslizável no celular', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const galeria = page.locator('.galeria');
  const temRolagem = await galeria.evaluate((el) => el.scrollWidth > el.clientWidth + 4);
  expect(temRolagem).toBe(true);
});

test('CTA flutuante recua quando o mapa aparece', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await page.locator('[data-mapa]').scrollIntoViewIfNeeded();
  await expect(page.locator('.cta-flutuante')).toHaveAttribute('data-oculto', '');
});
