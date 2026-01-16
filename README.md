# Projeto de Navegação Avançada e UX - React Native

[cite_start]Este aplicativo foi desenvolvido como uma atividade prática para aplicar conceitos de navegação aninhada, tratamento de estados de interface (UX) e Deep Linking. [cite: 2, 3]

## 🛠️ Estrutura de Navegação
[cite_start]O app utiliza uma combinação de navegadores para criar um fluxo fluido: [cite: 4, 18]

* [cite_start]**Bottom Tabs:** Serve como a base do app, contendo as abas **Home** e **Profile**. [cite: 5, 6, 7]
* [cite_start]**Stack Navigator (Interno):** A aba Home possui uma navegação em pilha (Stack) para permitir o trânsito entre as telas **Home** e **Details**. [cite: 8, 9, 10, 24]

## 🧪 Tratamento de UX (Interface)
Para garantir uma boa experiência de usuário, nenhuma tela fica em branco. [cite_start]Os estados foram tratados da seguinte forma: [cite: 38, 39, 40]

1.  [cite_start]**Loading (Carregamento):** Implementado na `HomeScreen.js` usando um `ActivityIndicator` enquanto os dados são simulados. [cite: 28, 30, 41]
2.  [cite_start]**Empty (Lista Vazia):** Tratado na `HomeScreen.js` para exibir uma mensagem amigável quando não há dados para mostrar. [cite: 31, 42]
3.  [cite_start]**Error (Erro):** Implementado na `DetailsScreen.js` para capturar falhas de carregamento. [cite: 35, 37, 43]
4.  [cite_start]**Botão Tentar Novamente:** Na tela de erro, o usuário tem a opção de reprocessar a carga de dados. [cite: 38]

## 🔗 Deep Linking
[cite_start]O aplicativo está configurado para aceitar links externos. [cite: 44, 45]
* [cite_start]**Link:** `meuapp://details/:id` 
* [cite_start]**Comportamento:** Ao clicar no link, o app abre diretamente a tela de detalhes exibindo o parâmetro ID enviado. [cite: 47]

---
Desenvolvido para fins de estudo em Navegação Avançada e UX no React Native.