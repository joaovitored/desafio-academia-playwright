import { Given, When } from '../support/bdd.js';
import { LoginPage } from '../pages/LoginPage.js';
import { AdicionarDinheiroPage } from '../pages/adicionardinheiro.js';

Given('faço login com o usuário do ambiente', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.fazerLogin(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
});

When('acesso o módulo bancário', async ({ page }) => {
  const adicionarDinheiroPage = new AdicionarDinheiroPage(page);
  await adicionarDinheiroPage.abrirModuloBanking();
});

When('adiciono {int} reais na conta', async ({ page }, valor) => {
  const adicionarDinheiroPage = new AdicionarDinheiroPage(page);
  await adicionarDinheiroPage.preencherValor(valor);
  await adicionarDinheiroPage.confirmarDeposito();
});
