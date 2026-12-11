# Biblioteca de temas — OLIMPO NEXUS

Cada pasta representa um pacote visual completo. O pacote é selecionado uma única vez; o navegador utiliza automaticamente a imagem desktop ou mobile correspondente ao mesmo conjunto de fundo.

## Estrutura padrão

```
<tema>/
  theme.json
  backgrounds/
    desktop.webp
    mobile.webp
  cards/
  icons/
  textures/
  ornaments/
  previews/
```

## Regras obrigatórias

1. Tema é apresentação. Nunca contém lógica de negócio.
2. Não editar dados, fórmulas, cálculos, regras, IDs, eventos ou contratos dos módulos.
3. As imagens desktop/mobile são um par inseparável com um único `pairId`.
4. Adicionar arquivos à biblioteca não os ativa automaticamente.
5. Só publicar um pacote como aprovado depois da inspeção visual em desktop e mobile.
6. Preservar os arquivos originais; otimizações devem ser derivadas e identificadas.
7. Não usar imagens ampliadas artificialmente como masters.

## Especificações de referência

- Fundo desktop: alvo 3840×2160.
- Fundo mobile: alvo 2160×3840.
- Ícone mestre: alvo 2048×2048 PNG RGBA com transparência real.
- Cards: recursos de skin/estilo, sem markup que substitua o componente funcional.

## Estado inicial

- `poseidon-oceano`: pacote-base Poseidon; aguardando imagens e skins finais.
- `carros-automotivo`: pacote demonstrativo de outra identidade visual; aguardando imagens e skins.

Os caminhos de imagem permanecem nulos até recebermos e validarmos os arquivos. O tema Poseidon atual do dashboard continua sendo o padrão durante essa preparação.
