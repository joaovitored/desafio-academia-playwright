import { Given, When } from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';

Given('que faço login pela API com o usuário do ambiente', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  const resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
  const corpo = await resposta.json();
  ctx.token = corpo.accessToken;
});

When('deposito {int} reais pela API', async ({ request, ctx }, valor) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.depositar(ctx.token, valor, 'Depósito via automação de API');
  ctx.corpo = await ctx.resposta.json();
});

