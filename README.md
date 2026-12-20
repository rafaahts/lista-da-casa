# Compras da casa

Lista de compras da família, feita para o celular (Android e iPhone) como app web instalável.

- **Comprar:** o que precisa comprar. Itens urgentes ficam grandes e em vermelho no topo.
- **Em casa:** a despensa, com os níveis Cheio, Metade, Acabando e Acabou.
  - "Acabando" manda o item para a lista.
  - "Acabou" manda o item como urgente.
  - O que está na metade aparece na aba Comprar como "fique de olho".
- **Família:** quem mora junto, com código e link de convite.

## Como ligar o Firebase

Enquanto `config.js` estiver com `null`, o app roda em modo teste (os dados ficam só no aparelho).

1. Crie um projeto em https://console.firebase.google.com (plano gratuito Spark).
2. Em Authentication, ative o provedor **Google**. Em Configurações, adicione `rafaahts.github.io` aos domínios autorizados.
3. Crie o **Firestore Database** e cole as regras de `firestore.rules` na aba Regras.
4. Em Configurações do projeto, adicione um **App da Web** e cole o objeto `firebaseConfig` em `config.js`.

## Publicação

O GitHub Pages publica a branch `main`. Endereço: https://rafaahts.github.io/lista-da-casa/
