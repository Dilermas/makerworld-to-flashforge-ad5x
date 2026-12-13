# Créditos e avisos de terceiros / Third-Party Notices

## MakerWorld to Snapmaker U1

- **Projeto:** makerworld-to-snapmaker-u1
- **Autores:** Dragon2203, gwmeek
- **Fonte:** https://github.com/Dragon2203/makerworld-to-snapmaker-u1
- **Licença:** MIT (ver `LICENSE`)

Esta extensão é um fork adaptado para a FlashForge AD5X. Reaproveita, com
alterações, a integração com o MakerWorld (`content.js`, `injected.js`), o
download do arquivo convertido (`background.js`, `u1_output_download.js`,
`u1_download_settings.js`) e o sistema de diagnóstico e relatório de erro
(`converter.js`, `u1_error_report.js`).

Os dados de perfil (`assets/ax`) e as ferramentas (`tools/`) foram escritos
para este projeto.

## MakerWorld to FlashForge C5 (edição original)

O motor de conversão (`ax_engine.js`) descende do da "MakerWorld to FlashForge
C5" 1.0.1, cujo autor não está identificado no pacote (o aviso de direitos dele
está em `LICENSE`, "MakerWorld to FlashForge C5 contributors"). Aqui ele foi
adaptado para a AD5X: um bico, IFS de 4 entradas, perfis de filamento da
FlashForge e o formato que a janela do Flash Studio grava para essa máquina.

## bambu-to-snapmaker-u1

- **Projeto:** bambu-to-snapmaker-u1
- **Autor:** thadius83
- **Fonte:** https://github.com/thadius83/bambu-to-snapmaker-u1
- **Licença:** PolyForm Noncommercial License 1.0.0 (ver `LICENSE-POLYFORM`)

> **Required Notice: Copyright thadius83 (https://github.com/thadius83)**

A extensão original contém partes derivadas desse projeto. A ideia de converter
o projeto preservando os ajustes do autor e trocando só o que depende da
máquina vem dessa linha de trabalho. Por respeito à licença, este fork é
distribuído **gratuitamente e sem fins comerciais**.

## Perfis do Flash Studio

Os arquivos em `assets/ax` são gerados a partir dos perfis de sistema que
acompanham o Flash Studio (FlashForge), que por sua vez derivam do OrcaSlicer
(AGPL-3.0). Eles descrevem configurações de impressão; nenhum código do Flash
Studio é incluído.

## JSZip

- **Fonte:** https://stuk.github.io/jszip/
- **Licença:** MIT / GPLv3 (dupla; aqui usada sob MIT)

Usada para ler e gravar os arquivos `.3mf` dentro do navegador.

## Marcas

MakerWorld e Bambu Studio são marcas da Bambu Lab. FlashForge, AD5X e
Flash Studio são marcas da FlashForge. Snapmaker é marca da Snapmaker. Este é
um projeto da comunidade, sem vínculo com nenhuma dessas empresas.
