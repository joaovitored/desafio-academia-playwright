# language: pt
@desafio
Funcionalidade: Depósito pela API na plataforma Testa aí QA
  Como QA
  Quero testar o depósito diretamente pela API
  Para validar o aumento de saldo de forma rápida

  Cenário: Adicionar dinheiro pela API com sucesso
    Dado que faço login pela API com o usuário do ambiente
    Quando deposito 100 reais pela API
    Então a API responde com o status 201
    E a resposta traz a mensagem "Saldo adicionado com sucesso."

