# Theme Package Contract v1 — OLIMPO NEXUS

## Objetivo
Permitir múltiplas identidades visuais completas sobre os mesmos módulos e componentes funcionais.

## Limite de responsabilidade
O motor de temas só pode aplicar propriedades visuais permitidas (tokens CSS, fundos, skins, ícones, texturas e ornamentos). Não pode ler, transformar, persistir ou escrever dados de negócio. Não pode substituir cálculos, fórmulas, fontes de dados, regras, IDs ou handlers.

## Fundo responsivo em par
Cada tema declara um único conjunto lógico de fundo com:
- `pairId` comum;
- `desktop.src` para a arte horizontal;
- `mobile.src` para a arte vertical;
- seleção do tema feita uma única vez;
- troca automática do recurso por media query/viewport.

Não há seletor separado de desktop e mobile para o usuário.

## Cards e ícones
Os pacotes fornecem skins e recursos visuais. O componente original continua responsável por dados, cálculos, acessibilidade, eventos e navegação. A skin não deve substituir o componente nem alterar sua estrutura funcional.

## Segurança e validação
- O manifesto deve ter `contractVersion: 1`.
- Somente caminhos relativos dentro do pacote são aceitos para imagens.
- Valores CSS são validados antes da aplicação.
- Arquivos novos ficam inativos até seleção explícita.
- A aprovação requer testes visuais em desktop/mobile e regressão funcional dos componentes.

## Compatibilidade
O pacote declara módulos/superfícies compatíveis. O catálogo pode conter temas de módulo e temas de identidade geral; a compatibilidade deve ser validada antes da aplicação.

## Não objetivos desta etapa
- Não trocar o fundo atual do dashboard Poseidon.
- Não alterar dashboard ou menu global.
- Não criar ou alterar dados de demonstração do módulo.
- Não integrar persistência de preferências à Central de Dados ainda.
- Não declarar o tema pronto antes de receber os ativos e executar os testes.
