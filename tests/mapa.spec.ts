import { test, expect } from '@playwright/test';

// Cada teste começa com o navegador "limpo" (sem localStorage), como um visitante novo.

test.describe('Mapa mental AWS', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('carrega a página, o banner da versão e o total de serviços', async ({ page }) => {
    await expect(page).toHaveTitle(/Mapas Mentais AWS/);
    await expect(page.locator('#bannerVersao')).toContainText('Versão 41');
    await expect(page.locator('#bannerVersao')).toContainText('AWS re:Invent 2026');
    await expect(page.locator('#resultadoInfo')).toHaveText(/^\d+ serviços no mapa$/);
  });

  test('a busca filtra os serviços e atualiza o contador', async ({ page }) => {
    await page.fill('#busca', 'lambda');
    await expect(page.locator('#resultadoInfo')).toHaveText(/\d+ serviços? encontrados?/);
    await expect(page.locator('#servicos-lista a', { hasText: 'AWS Lambda' }).first()).toBeVisible();
  });

  test('a busca ignora acentos', async ({ page }) => {
    await page.fill('#busca', 'seguranca');
    await expect(page.locator('#servicos-lista h2', { hasText: 'Segurança' })).toBeVisible();
  });

  test('busca sem resultado mostra a mensagem de vazio', async ({ page }) => {
    await page.fill('#busca', 'zzzzzz');
    await expect(page.locator('#resultadoInfo')).toHaveText('Nenhum serviço encontrado');
  });

  test('digitar "invent" mostra só as novidades do re:Invent 2026', async ({ page }) => {
    await page.fill('#busca', 'invent');
    await expect(page.locator('#servicos-lista a', { hasText: 'Amazon Ergo' })).toBeVisible();
    await expect(page.locator('#servicos-lista a', { hasText: 'AWS Greenlight' })).toBeVisible();
    // Todo item listado deve citar o re:Invent no nome ou estar numa categoria que cita
    const itens = await page.locator('#servicos-lista li a').allTextContents();
    expect(itens.length).toBeGreaterThanOrEqual(20);
    for (const nome of itens) {
      expect(nome.toLowerCase()).toContain('invent');
    }
  });

  test('o botão de limpar volta para a lista completa', async ({ page }) => {
    await page.fill('#busca', 'invent');
    await expect(page.locator('#clearBtn')).toBeVisible();
    await page.click('#clearBtn');
    await expect(page.locator('#busca')).toHaveValue('');
    await expect(page.locator('#resultadoInfo')).toHaveText(/serviços no mapa/);
  });

  test('todos os links abrem em nova aba e sem acesso ao opener', async ({ page }) => {
    const sem = await page.locator('#servicos-lista li a:not([target="_blank"][rel~="noopener"])').count();
    expect(sem).toBe(0);
  });
});

test.describe('Tutorial "Como usar"', () => {
  test('na primeira visita o tutorial aparece e o botão "Como usar" fica escondido', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#comoUsar')).toBeVisible();
    await expect(page.locator('#comoUsar')).toContainText('Todos os serviços da AWS');
    await expect(page.locator('#abrirTutorial')).toBeHidden();
  });

  test('fechar o tutorial mostra o botão e a escolha é lembrada ao recarregar', async ({ page }) => {
    await page.goto('/');
    await page.click('#fecharTutorial');
    await expect(page.locator('#comoUsar')).toBeHidden();
    await expect(page.locator('#abrirTutorial')).toBeVisible();

    await page.reload();
    await expect(page.locator('#comoUsar')).toBeHidden();
    await expect(page.locator('#abrirTutorial')).toBeVisible();
  });

  test('o botão "Como usar" reabre o tutorial', async ({ page }) => {
    await page.goto('/');
    await page.click('#fecharTutorial');
    await page.click('#abrirTutorial');
    await expect(page.locator('#comoUsar')).toBeVisible();
    await expect(page.locator('#abrirTutorial')).toBeHidden();
  });

  test('a página não quebra quando o localStorage está bloqueado', async ({ page }) => {
    const erros: string[] = [];
    page.on('pageerror', e => erros.push(e.message));
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() { throw new DOMException('bloqueado', 'SecurityError'); }
      });
    });
    await page.goto('/');
    await expect(page.locator('#comoUsar')).toBeVisible();
    await page.click('#fecharTutorial');
    await expect(page.locator('#abrirTutorial')).toBeVisible();
    await page.fill('#busca', 'lambda');
    await expect(page.locator('#resultadoInfo')).toContainText('encontrado');
    expect(erros).toEqual([]);
  });
});
