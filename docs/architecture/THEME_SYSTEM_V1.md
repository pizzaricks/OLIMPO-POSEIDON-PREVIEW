# OLIMPO NEXUS — Theme System v1
**Status:** arquitetura inicial em validação  
**Escopo:** repositório de preview `pizzaricks/OLIMPO-POSEIDON-PREVIEW`  
**Regra:** não integrar ao repositório principal sem validação e autorização explícita.

## 1. Objetivo

Cada módulo terá um pacote de tema completo e independente. O pacote reúne identidade cromática, fundos, iconografia, texturas, ornamentos e configuração visual. Um Theme Engine compartilhado aplica o pacote correspondente ao módulo ativo.

Módulos previstos:
- Poseidon
- Hércules
- Zeus
- ATLAS
- CRONOS

## 2. Princípios obrigatórios

1. **Um motor, cinco pacotes:** comportamento e carregamento são globais; os ativos e tokens são específicos por módulo.
2. **Isolamento:** um tema não deve depender dos arquivos internos de outro.
3. **Identidade global preservada:** marca, menu lateral, botão hambúrguer, hierarquia e navegação compartilhada não são substituídos pelos temas dos módulos.
4. **Área de conteúdo tematizada:** fundos, superfícies, bordas, destaques, ícones e elementos internos acompanham o módulo ativo.
5. **Responsividade:** cada pacote declara recursos para desktop e mobile; não se deve apenas recortar uma composição desktop.
6. **Fonte preservada:** arquivos-mestre nunca são sobrescritos por versões comprimidas, redimensionadas ou derivadas.
7. **Aprovação visual:** nenhum ativo provisório se torna definitivo ou entra no menu compartilhado sem validação.
8. **Sem custo adicional:** priorizar formatos e ferramentas gratuitos; não habilitar serviços pagos.

## 3. Estrutura de diretórios proposta

```text
assets/olimpo/
  theme-engine/
    README.md
    theme-registry.json
    tokens.schema.json
  themes/
    poseidon/
      theme.json
      README.md
      tokens/
        colors.css
        surfaces.css
        effects.css
      backgrounds/
        master/
        desktop/
        mobile/
      icons/
        master/
        desktop/
        mobile/
      textures/
      ornaments/
      previews/
    hercules/
      (mesma estrutura)
    zeus/
      (mesma estrutura)
    atlas/
      (mesma estrutura)
    cronos/
      (mesma estrutura)
  shared/
    brand/
    navigation/
    ui/
```

A estrutura atual `assets/olimpo/icons/` será preservada durante a transição. A migração ou reorganização dos arquivos existentes só ocorrerá depois de inventariar e validar os ativos; não apagar nem mover originais nesta etapa.

## 4. Contrato de cada pacote

Cada pasta de tema deve conter:

- `theme.json`: identificador, nome, versão, estado, paleta, recursos e caminhos dos ativos.
- `README.md`: direção artística, especificações, inventário e aprovação.
- `tokens/`: variáveis de cor, superfície, borda, sombra e efeitos.
- `backgrounds/`: fundos-mestre e derivados responsivos.
- `icons/`: símbolos principais, navegação e ícones funcionais do módulo.
- `textures/` e `ornaments/`: recursos decorativos opcionais, sempre discretos e otimizados.
- `previews/`: pranchas e capturas de validação, nunca usadas como ativos de produção.

## 5. Padrões técnicos de imagem

### Ícones
- Mestre: PNG, RGBA, transparência alpha real, alvo de 2048 × 2048 px nativos.
- Derivados de interface: PNG/WebP com alpha, gerados a partir do mestre; manter uma versão de 512 × 512 px para telas de alta densidade.
- Exibição: dimensionamento por CSS conforme contexto; a dimensão do arquivo não deve ser confundida com o tamanho visual na tela.
- Composição: símbolo centralizado, margem de segurança consistente e escala visual equivalente entre módulos.
- Não ampliar artificialmente um arquivo pequeno e rotulá-lo como mestre de alta resolução. Se não existir fonte nativa suficiente, registrar a limitação e produzir uma nova arte.

### Planos de fundo
- Mestre desktop: composição de referência em alta resolução, alvo 3840 × 2160 px.
- Mestre mobile: composição vertical própria, alvo 2160 × 3840 px; não depender de crop agressivo do desktop.
- Derivados web: AVIF ou WebP, com qualidade visual validada e fallback compatível quando necessário.
- Manter áreas de leitura seguras para títulos, cards e gráficos; fundos não podem prejudicar contraste ou legibilidade.
- Fundos devem ser nomeados por contexto (por exemplo, `dashboard`, `overview`, `detail`) e não por nomes vagos como `bg-final-2`.

As dimensões acima são metas de produção, não autorização para interpolar arquivos de baixa resolução. A disponibilidade de um mestre real deve ser verificada antes de aprovar o ativo.

## 6. Tokens visuais

Cada tema deve declarar, no mínimo:
- `color.brand`, `color.accent`, `color.accentStrong`
- `color.background`, `color.surface`, `color.surfaceElevated`
- `color.textPrimary`, `color.textSecondary`, `color.border`
- `effect.glow`, `effect.shadow`, `effect.overlay`
- `background.dashboard.desktop`, `background.dashboard.mobile`

Os componentes devem consumir tokens sem codificar cores específicas do módulo diretamente em cada componente. Contraste e estados de foco/hover precisam ser testados em cada tema.


## 6A. Sistema de transparência, opacidade e legibilidade

Esta deliberação faz parte obrigatória do Theme System e deve ser implementada no preview antes de considerar qualquer tema concluído.

### Controles e granularidade
- Oferecer escala contínua de 0% a 100% para transparência/opacidade, com indicação clara do comportamento do controle.
- Permitir ajustes independentes para: camada/overlay do background, cards, painéis, gráficos, menus e barras laterais, bordas, blur/efeito de vidro, contraste e textos.
- Permitir uma configuração-base por módulo e ajustes específicos por componente, sem obrigar todos os componentes a compartilhar o mesmo valor.
- Cada módulo mantém seus próprios valores e cores: Poseidon, Hércules, Zeus, ATLAS e CRONOS não devem herdar valores cromáticos ou de transparência fixos de outro módulo.
- Separar configurações de desktop e mobile quando o enquadramento, a densidade ou a legibilidade exigirem valores diferentes.
- Disponibilizar restauração dos valores originais/padrão do tema.

### Regras visuais
- O background deve admitir ajuste de escurecimento/overlay para manter a leitura de cards, gráficos e textos.
- Cards devem poder variar continuamente de transparentes a totalmente fechados/opacos.
- Painéis, gráficos, menus e barras laterais devem ter controles próprios de superfície e transparência.
- Blur, bordas e contraste são controles complementares; não devem ser usados para mascarar uma combinação de fundo/superfície mal calibrada.
- A validação deve cobrir legibilidade real dos dados, hierarquia, estados ativos e acessibilidade em desktop e mobile.

### Valores e status
- A escala contínua de 0–100% e a independência por módulo/componente são requisitos aprovados.
- Percentuais pontuais anteriormente usados em exemplos (como overlay de fundo ou transparência de card) são apenas referências ilustrativas, não presets finais aprovados. Os valores iniciais de cada módulo devem ser calibrados visualmente e testados no preview.
- Nenhum ajuste de transparência pode alterar as dimensões, proporções, nomes/caminhos ou composição dos backgrounds aprovados. A troca de arte deve preservar o contrato desktop/mobile e ser testada antes da atualização oficial.

## 7. Manifesto de tema — formato inicial

```json
{
  "id": "poseidon",
  "name": "Poseidon",
  "version": "1.0.0",
  "status": "draft",
  "assets": {
    "backgrounds": {
      "dashboard": {
        "desktop": "backgrounds/desktop/dashboard.avif",
        "mobile": "backgrounds/mobile/dashboard.avif"
      }
    },
    "icons": {
      "module": {
        "master": "icons/master/poseidon.png",
        "desktop": "icons/desktop/poseidon.png",
        "mobile": "icons/mobile/poseidon.png"
      }
    }
  }
}
```

O manifesto acima é um contrato inicial ilustrativo. Caminhos só serão considerados válidos quando os arquivos correspondentes existirem e forem aprovados.

## 8. Comportamento do Theme Engine

1. Identificar o módulo ativo.
2. Resolver o tema pelo registro central.
3. Carregar manifesto e tokens do pacote.
4. Aplicar tokens na área de conteúdo e componentes internos.
5. Selecionar fundos e recursos conforme viewport e contexto.
6. Preservar navegação global e estado funcional da aplicação.
7. Se um ativo estiver ausente, usar fallback neutro e registrar o recurso pendente; nunca quebrar a interface.

A troca de módulo deve atualizar o tema sem recarregar toda a aplicação e sem perder o estado global de navegação.

## 9. Identidades cromáticas iniciais

- **Poseidon:** azul oceânico, azul profundo, prata e energia ciano.
- **Hércules:** bronze, âmbar, fogo e ouro envelhecido.
- **Zeus:** dark, ouro envelhecido, dourado e energia elétrica clara.
- **ATLAS:** bronze, ouro fosco, pedra e geometria mitológica.
- **CRONOS:** bronze antigo, metal trabalhado, vidro e areia dourada.

Essas direções não fixam ainda os valores HEX definitivos. A paleta será calibrada com as artes e fundos aprovados.

## 10. Sequência de validação

1. Revisar esta arquitetura e ajustar o contrato.
2. Implementar um pacote-piloto de Poseidon no preview.
3. Validar desktop, mobile, contraste, legibilidade, carregamento e troca de tema.
4. Validar a integração com o menu compartilhado sem descaracterizá-lo.
5. Replicar o padrão para Hércules, Zeus, ATLAS e CRONOS.
6. Somente depois da aprovação, preparar integração no repositório principal.

## 11. Fora do escopo desta etapa

- Não substituir o menu global.
- Não publicar ícones ainda não aprovados.
- Não alterar o repositório principal `pizzaricks/PROJETO-OLIMPO`.
- Não mover, excluir ou sobrescrever os ativos originais existentes.
- Não contratar serviços nem ativar planos pagos.
