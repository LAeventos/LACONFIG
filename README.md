# LA Generator 4.4 — Templates em pastas completas

## Como usar
1. Extraia este ZIP por completo.
2. Abra `index.html` no navegador.
3. Escolha um dos 16 modelos, preencha os dados e adicione as imagens.
4. Clique em **Gerar ZIP completo para GitHub**.
5. Extraia o ZIP gerado e envie TODO o conteúdo para a raiz do repositório.

## Arquitetura
- `templates/modelo-01` até `templates/modelo-16`: fontes completas de cada site.
- `js/templates-data.js`: cópia incorporada das pastas para o Generator funcionar offline ao abrir com dois cliques.
- O exportador percorre o manifesto completo do modelo. Nenhum arquivo de assets, vídeo, JavaScript ou configuração depende de uma lista fixa.

## ZIP final
O pacote produzido contém `index.html`, `style.css`, `script.js`, `config.json`, `README.md`, `assets/` e o arquivo do projeto diretamente na raiz.


## Exportação segura no Windows

Os sites gerados pela versão 4.4 incorporam o CSS e o JavaScript diretamente no `index.html`. Por isso, o ZIP final não precisa de arquivos separados `style.css` e `script.js`. Essa mudança evita páginas sem formatação ao abrir localmente e reduz alertas do Windows Defender durante a extração. A pasta `assets` continua contendo imagens e vídeos.


## Editor completo de textos
A etapa Informações agora permite alterar também títulos de seções, botões, mensagens do formulário e todo o conteúdo dos oito equipamentos: nome, descrição do card, descrição do modal, características, três opções com descrições e selos, além dos adicionais.


## Mídias por equipamento
Na etapa de conteúdo, cada equipamento possui seu próprio seletor de imagem e vídeo. O arquivo escolhido no Equipamento 01 é aplicado exclusivamente ao card 01, evitando trocas de posição. Na etapa seguinte ficam apenas a logo e a foto de fundo.

## Correção de exportação da cor do texto
A cor escolhida em **Etapa 2 > Cor do texto** agora é gravada no `style.css` e no `config.json` do ZIP exportado. A prévia e o projeto final usam a mesma cor, sem alterar a estrutura dos modelos.

## Correção pontual — Hero na exportação
A imagem principal voltou a ser gravada diretamente no HTML do projeto exportado, mantendo a configuração de cor do texto da versão anterior.


## Versão 4.7
A edição da caixa “Ver opções e detalhes” foi movida para uma seção própria logo após Cores. As alterações agora são aplicadas na prévia completa e incorporadas ao ZIP exportado, com estilos Metal, Vidro, Neon e Clean.
