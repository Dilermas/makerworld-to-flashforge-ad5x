# MakerWorld to FlashForge AD5X

**[Baixar a última versão / Download the latest release](https://github.com/Dilermas/makerworld-to-flashforge-ad5x/releases/latest)**

Extensão para Chrome (e outros navegadores Chromium) que converte os perfis de
impressão do **MakerWorld** e projetos do **Bambu Studio** em projetos nativos do
**Flash Studio** para a **FlashForge AD5X**.

No MakerWorld aparece um botão **FlashForge AD5X** logo abaixo dos filtros "Todas as
impressoras" e "Cores de impressão". Ao ligá-lo, o botão de download vira
**Converter para FlashForge AD5X**. Um clique baixa o arquivo `-AD5X.3mf`, pronto para
abrir no Flash Studio.

> Mesma base da **MakerWorld to FlashForge C5**, derivada da
> [MakerWorld to Snapmaker U1](https://github.com/Dragon2203/makerworld-to-snapmaker-u1)
> (Dragon2203, gwmeek, thadius83). Gratuito e sem fins comerciais.

## O que a conversão faz

| Parte do projeto | O que acontece |
| --- | --- |
| Peças, pintura de cores, placas, objetos, modificadores, ajustes por objeto | Copiados como estão |
| Impressora | AD5X (bico 0.25 / 0.4 / 0.6 / 0.8, igual ao do projeto) |
| Perfil de processo | Perfil Standard da AD5X com a altura de camada mais próxima da do autor |
| Ajustes do autor (qualidade, paredes, preenchimento, suporte, topo/fundo, velocidades, costura…) | Aplicados por cima do perfil da AD5X |
| Temperaturas, ventoinhas, retração, torre de purga, acelerações | **Ficam de fábrica da AD5X** (são calibrados para a máquina) |
| Filamentos | Cor do autor + perfil FlashForge do mesmo material (PLA Basic, PLA Silk, PLA Matte, HS PLA, PETG Pro, ABS, ASA, TPU…) |
| Volumes de purga entre cores | Os do autor |
| Mesa diferente (A1 mini, H2D, H2S…) | Cada placa é levada para a mesa de 220 × 220 mm |
| G-code já fatiado para a Bambu | Removido |

O arquivo gerado tem a mesma estrutura de um projeto salvo pelo próprio
Flash Studio, inclusive a lista de ajustes alterados
(`different_settings_to_system`). É ela que faz o fatiador mostrar os ajustes
do autor como alterações em cima do perfil da AD5X.

Tudo roda **no seu navegador**: nenhum arquivo é enviado para servidor nenhum,
não precisa de conta nem de programa extra.

## Instalação

1. Baixe o arquivo `.zip` da [última versão](https://github.com/Dilermas/makerworld-to-flashforge-ad5x/releases/latest)
   e descompacte num lugar que não vai apagar.
2. No Chrome, abra `chrome://extensions`.
3. Ligue **Modo do desenvolvedor** (canto superior direito).
4. Clique em **Carregar sem compactação** e escolha esta pasta (a que tem o
   `manifest.json`).
5. Fixe o ícone **AD5X** na barra.

Convive com as extensões da FlashForge C5, da Kobra X e Kobra 4, da SPARKX i7 e
do Snapmaker U1 na mesma página: ligar o botão de uma desliga o das outras.

## Como usar

### Direto no MakerWorld

1. Entre na sua conta do MakerWorld e abra um modelo.
2. Em **Arquivos de impressão**, clique no botão **FlashForge AD5X**.
3. Escolha o perfil de impressão que quer converter.
4. Clique em **Converter para FlashForge AD5X**.
5. O arquivo `nome-do-perfil-AD5X.3mf` vai para a pasta Downloads.
6. Abra no Flash Studio, troque os filamentos pelos seus e fatie.

### Arquivo que já está no computador

1. Clique no ícone **AD5X** da extensão.
2. Em **Converter um 3MF que já está no computador**, arraste o `.3mf`.
3. O convertido vai para Downloads e a página mostra o relatório (perfil
   escolhido, filamentos, ajustes do autor aplicados, avisos).

## Avisos que podem aparecer

- **Mais de 4 cores:** o IFS tem 4 entradas; as cores são mantidas e você junta
  ou troca no Flash Studio.
- **Temperaturas incompatíveis:** o fatiador recusa misturar materiais de
  temperaturas muito diferentes; troque os filamentos pelos que vai usar.
- **Mesa de origem maior que a da AD5X:** a mesa da AD5X tem 220 × 220 mm;
  peças feitas para mesas de 256 mm podem não caber.

Sempre confira o projeto no Flash Studio antes de imprimir.

## Para quem quer mexer no código

```
manifest.json            extensão (Chrome/Edge/Brave)
content.js, injected.js  integração com o MakerWorld (herdado do U1)
converter.js             etapas, diagnóstico e erros
ax_engine.js             motor de conversão (sem DOM; roda no navegador e no Node)
ax_settings.js           configurações padrão
options.*                página de configurações e conversão local
assets/ax/               o que o Flash Studio grava num projeto novo da AD5X
tools/gerar_perfis.py    regenera assets/ax usando o Flash Studio instalado
tools/ref/               o que só a janela do Flash Studio grava (ordem das chaves, extras)
tests/convert.cjs        converte um 3MF pela linha de comando (Node)
```

Converter um arquivo no terminal:

```bash
node tests/convert.cjs "/caminho/modelo.3mf"
```

Quando o Flash Studio for atualizado, regenere os perfis:

```bash
python3 tools/gerar_perfis.py
```

## Testes

Conferida com 83 projetos reais (Bambu A1, A1 mini, P1S, P2S, X1C, X2D, H2C,
H2D e H2S, Anycubic, FlashForge, Creality e Prusa; de 1 a 32 cores; bicos 0.4 e
0.6; PLA, PETG, ABS e fibra de carbono): todos converteram e 56 fatiaram no
Flash Studio. Dos outros 27, 24 têm peças maiores que a mesa de 220 × 220 mm
(a extensão avisa) e 3 param pelo mesmo motivo nas extensões das outras
impressoras (mistura de materiais de temperaturas diferentes no projeto de
origem e falhas da linha de comando do fatiador).
Quatro projetos foram abertos na janela do Flash Studio e salvos de novo: em
três o arquivo que ele grava sai igual ao convertido; no quarto o Flash Studio
mostra os ajustes do autor na tela, mas ao salvar regrava os valores do perfil
(acontece igual com a extensão da Creator 5).
Ainda não houve teste de impressão na máquina; se algo sair estranho, abra
uma issue com o link do modelo.

Perfis gerados com o Flash Studio (Orca-Flashforge 2.4.2, perfis 02.04.00.10).

Licenças: MIT (`LICENSE`) e PolyForm Noncommercial para as partes derivadas
(`LICENSE-POLYFORM`). Veja `THIRD_PARTY_NOTICES.md`.
