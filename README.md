# Landing page Tecnexus | Sensoriamento por fibra óptica para mineração

Site estático (HTML, CSS e JavaScript puros). Não precisa de servidor, banco de dados nem instalação.

## O que tem na pasta
- `index.html` — Home (landing page)
- `portfolio.html` — Portfólio
- `politica-de-privacidade.html` — Política de Privacidade
- `assets/` — estilos, script, imagens e fontes (`assets/fonts`, família Inter sob licença OFL; em iPhone, iPad e Mac o site usa automaticamente a fonte do sistema da Apple)
- `.nojekyll` — arquivo vazio exigido pelo GitHub Pages (não apague)

## Publicar no GitHub Pages (sem VS Code)
1. No GitHub, clique em **New repository**. Nome sugerido: `sensoriamento-mineracao`. Deixe **Public** e crie.
2. Na página do repositório, clique em **uploading an existing file** (ou Add file, Upload files).
3. Arraste **o conteúdo** desta pasta (os 3 arquivos .html, a pasta `assets` e o `.nojekyll`). Os arquivos `index.html` precisam ficar na raiz, não dentro de outra pasta. Clique em **Commit changes**.
4. Vá em **Settings, Pages**. Em *Build and deployment*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve.
5. Em cerca de 2 minutos o endereço aparece no topo da mesma tela: `https://SEU-USUARIO.github.io/sensoriamento-mineracao/`. Qualquer pessoa com o link acessa.

## Endereço próprio (ex.: sensoriamento.tecnexus.com.br)
1. Em **Settings, Pages, Custom domain**, digite o endereço e salve.
2. Quem administra o DNS da Tecnexus cria um registro **CNAME**: nome `sensoriamento`, valor `SEU-USUARIO.github.io`.
3. Depois que o DNS propagar, marque **Enforce HTTPS** (o certificado é automático).

## Ligar a medição de visitas (Google Analytics 4)
1. Em analytics.google.com, crie uma propriedade e um fluxo de dados da Web. Copie o **ID de medição** (formato `G-XXXXXXXXXX`).
2. Abra `assets/js/main.js` e troque `G-XXXXXXXXXX` na linha `var GA_ID = ...`. No GitHub dá para editar pelo ícone de lápis.
3. Pronto. O Google Analytics só carrega **depois que o visitante clica em Aceitar** no aviso de cookies. Enquanto o ID for o de exemplo, nada é carregado.
4. As estatísticas aparecem em analytics.google.com (Relatórios, Tempo real). Os cliques nos botões de contato são registrados como o evento `contact_click`, com o parâmetro `method` (whatsapp_hero, email_final etc.). Marque esse evento como **conversão** em Admin, Eventos.

## Visual
A primeira dobra é escura; as seguintes alternam entre branco e cinza claro, com uma seção escura para o gráfico waterfall e outra no fechamento.

## Para editar textos
Abra os arquivos .html em qualquer editor (VS Code ou o lápis do GitHub). Textos estão em português, em ordem de leitura.

## Pontos para validar antes de divulgar
- **Números de sensoriamento:** vêm de materiais técnicos de fabricantes (+10% de manutenções por roletes; US$ 135 mil a 535 mil por hora para correia de 1,8 m de largura; resolução de até 0,5 m e ±0,5 °C no calor; ±1 m em perímetros; ±10 m em dutos; detecção a até 10 m de um corte). Confirme com a equipe técnica que valem para os modelos vendidos.
- **Projetos Vale S11D e Orteng/CSN:** os números vêm do portfólio do site da Tecnexus. Confirme se podem citar os clientes pelo nome.
- **Garantias:** a redação do "Do sistema" vem de informação do fornecedor. Confirme os termos exatos.
- **Política de Privacidade:** o texto resume a política do site e inclui um complemento sobre medição de visitas. Peça revisão do jurídico. O contato do encarregado (DPO) é o que consta na política do site.
- **WhatsApp:** confirme que o (31) 3267-3922 está cadastrado no WhatsApp.
- **Imagens:** foram extraídas de materiais técnicos, sem logos de terceiros. Confirme os direitos de uso. A imagem da correia com rolete destacado é uma ilustração.
- **Hexatronic/K-NET:** citados no Portfólio por orientação da Tecnexus. A página de tecnologia do site mostra só o logo da K-NET.
- **Link do ícone de site:** aponta para ig.rdstation.com/tecnexussolucoes.
