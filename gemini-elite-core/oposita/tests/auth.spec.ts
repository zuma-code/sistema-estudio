import { test, expect } from '@playwright/test';

test('registro de nuevo usuario', async ({ page }) => {
  await page.goto('/registro');
  await page.fill('[name=nombre]',   'Test User');
  await page.fill('[name=email]',    'test@oposita.es');
  await page.fill('[name=password]', 'test1234');
  await page.click('button[type=submit]');
  // Tras registro exitoso, debería redirigir a temas
  await expect(page).toHaveURL(/\/temas/);
});

test('acceso a tema y pestaña IA', async ({ page }) => {
  // Nota: Para este test se requeriría una sesión activa o bypass de auth
  await page.goto('/tema/1/ia');
  // Verificar que el input de la IA está presente
  const input = page.locator('input[placeholder*="Escribe tu duda"]');
  await expect(input).toBeVisible();
  
  await input.fill('¿Qué es la deuda tributaria?');
  await page.click('button[type=submit]');
  
  // Verificar que aparece el indicador de carga o la respuesta
  await expect(page.locator('.prose')).toBeVisible();
});
