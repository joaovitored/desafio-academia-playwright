# language: pt
@desafio
Funcionalidade: Adicionar dinheiro na plataforma Testa aí QA
  Como aluno da academia
  Quero adicionar dinheiro na minha conta
  Para aumentar o meu saldo disponível

  Cenário: Adicionar dinheiro com sucesso
    Dado que acesso a plataforma
    E faço login com o usuário do ambiente
    Quando acesso o módulo bancário
    E adiciono 100 reais na conta
    Então vejo a mensagem "Saldo adicionado com sucesso."
