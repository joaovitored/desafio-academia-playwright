export class AdicionarDinheiroPage {
  constructor(page) {
    this.page = page;
    this.botaoModuloBanking = page.locator('.module-card', { hasText: 'Banco QA' }).getByRole('button', { name: 'Acessar' });
    this.campoValorDeposito = page.getByLabel('Valor do depósito');
    this.botaoEnviarDeposito = page.getByRole('button', { name: 'Adicionar saldo' });
  }

  async abrirModuloBanking() {
    await this.botaoModuloBanking.click();
  }

  async preencherValor(valor) {
    await this.campoValorDeposito.fill(String(valor));
  }

  async confirmarDeposito() {
    await this.botaoEnviarDeposito.click();
  }

  async adicionarDinheiro(valor) {
    await this.abrirModuloBanking();
    await this.preencherValor(valor);
    await this.confirmarDeposito();
  }
}
