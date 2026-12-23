# LM AUTOCAR — site institucional

**Importante: este pacote já vem com `index.html` na raiz do ZIP.** Não existe uma pasta extra `lm_autocar` para confundir a publicação.

## Publicar no GitHub Pages
1. Baixe e extraia `LM_AutoCar_GitHub.zip`.
2. Abra a pasta extraída. Você deve ver `index.html`, `style.css`, `script.js` e `assets/`.
3. No GitHub, abra o repositório e use **Add file → Upload files**.
4. Arraste os quatro itens acima (incluindo a pasta `assets`) para a página principal do repositório. Não envie a pasta externa que contém tudo; envie o conteúdo dela.
5. Faça Commit changes.
6. Em **Settings → Pages**, escolha **Deploy from a branch**, `main` e `/(root)`.
7. Aguarde o deploy e abra o endereço Pages.

## Estrutura obrigatória
```
index.html
style.css
script.js
assets/
  lm-autocar-logo.png
README.md
```

## Mapa 3D
O mapa usa MapLibre GL JS + estilo Liberty do OpenFreeMap e dados OpenStreetMap, com prédios em extrusão 3D, inclinação e marcador pulsante. Requer internet e os serviços externos carregados pelo navegador.

**O marcador é demonstrativo no centro de São Paulo.** O endereço exato da loja não foi fornecido; não seria correto fingir que aquele ponto é o endereço real. Atualize `center` em `script.js` quando tiver latitude/longitude reais.

## Contatos
- WhatsApp: +55 11 96267-0452
- E-mail: btautostudio@gmail.com
- Discord: https://discord.gg/Q9mjEBZjMA

## Notas
- Fotos da galeria são referências ilustrativas; substitua pelas fotos reais da empresa.
- O formulário monta a mensagem e abre o WhatsApp. Por limitações do navegador, fotos selecionadas precisam ser anexadas manualmente na conversa.
- Não foram inventados endereço, avaliações, horários ou garantias.
