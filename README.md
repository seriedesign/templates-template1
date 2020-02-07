- - -


# Novidades 04/02/2020



- atualização da build para ser usada como um repositório no mesmo nível das lojas
- atualização dos scripts no `package.json`
- atualização no caminho dos arquivos no arquivo `dependencies.js`


> A build não será mais usada como submodule, então os submodules de build podem ser excluídos (os da wiki se mantém).


- - -


# Conteúdos

1. [Preparando o ambiente](#preparando-o-ambiente-rocket)
    - [Instalando a build pela primeira vez](#instalando-a-build-pela-primeira-vez)
    - [Rodando a build](#rodando-a-build)
    - [Wiki como submodule](#wiki-como-submodule)
    - [Controle de dependências via npm](#controle-de-dependências-via-npm)
1. [Documentação](#documenta%C3%A7%C3%A3o)
1. [Estrutura do projeto](#estrutura-do-projeto)


- - -



## Preparando o ambiente :rocket:



### Instalando a build pela PRIMEIRA VEZ

- **esse processo só é feito na primeira vez**
- clonar o repositório da build vnda/setup/build> na mesma pasta das lojas (como se fosse uma loja)
- dentro da build instalar as dependências de desenvolvimento:

```bash
npm i
```


- - -


### Rodando a build


> atualizar no `package.json` o **name** do projeto (deve ser igual ao nome do repositório e url de stg)


`npm run dev`: executa o comando para começar a desenvolver e atualizar os arquivos no Dropbox

`npm run wiki`: adiciona o submodule da wiki na loja pela **primeira vez**

`npm run update`: atualiza o submodule da wiki quando o projeto já possui o submodule


- - -



### Wiki[*](https://docs.gitlab.com/ee/user/project/wiki/) como submodule

Na Wiki do projeto é onde serão registradas as orientações de cadastro da respectiva loja.

>Antes de executar o comando é necessário ir até o projeto no GitLab, ir em > Wiki > Crie sua primeira página e criar uma página, pode ser da `home.md`.



- - -



### Controle de dependências via npm



- instalar a dependência passando a flag `-D`, por exemplo:

```bash
npm i swiper -D
```

>>> 
IMPORTANTE
As dependências devem ser instaladas na raiz de cada projeto, jamais dentro do repositório da build.
>>>

- no arquivo `dependencies.js` que está na raiz do projeto adicionar os arquivos que devem ser importados da dependência para o projeto, exemplo:

```javascript
const path = require('path');
const current_project = path.basename(__dirname);
const basePath = `../${ current_project }/node_modules`;

module.exports = {
  modules: [
    {'swiper': {
      'files': [
        `${basePath}/swiper/js/swiper.min.js`
      ]
    }}
  ]
}
```


- por default, já estão nas dependências da estrutura_padrão: `jquery ^3.4.1`, `swiper ^5.3.0` e `vanilla-lazyload" ^12.4.0`;
- também é possível adicionar uma função para cada módulo caso este possua particularidades (pasta de destino diferente, por exemplo);
- para passar uma função ao módulo é necessário criar uma função denominada **init** fora da matriz de **files** passando o `gulp` como parâmetro;
- abaixo um exemplo usando o Slick:

```javascript
const path = require('path');
const basePath = '../node_modules';
const current_project = path.basename(__dirname);
const output_folder = `../../Dropbox/vnda_stg_${ current_project }`;

module.exports = {
  modules: [
    {'slick-carousel': {
      'files': [
        `${basePath}/slick-carousel/slick/ajax-loader.gif`,
        `${basePath}/slick-carousel/slick/slick.css`,
        `${basePath}/slick-carousel/slick/slick.min.js`,
        `${basePath}/slick-carousel/slick/fonts/slick.eot`,
        `${basePath}/slick-carousel/slick/fonts/slick.ttf`,
        `${basePath}/slick-carousel/slick/fonts/slick.woff`
      ],
      'init': function (gulp) {
        console.log('function module slick-carousel');
        
        return gulp.src(`${basePath}/slick-carousel/slick/fonts/slick.svg`, )
          .pipe(gulp.dest(`${ output_folder }/public/fonts/slick`))
      }
    }}
  ]
}
```



- - -


## Documentação

[Primeiros passos na criação de um setup](https://docs.vnda.com.br/docs/setup/primeiros-passos/)

[Templates padrão](https://docs.vnda.com.br/docs/setup/templates/templates/)

[Noções básicas do Liquid](https://docs.vnda.com.br/docs/liquid/nocoes-basicas/)


- - -


## Estrutura do projeto

Cada setup possui um repositório no grupo `@vnda/setup`, baseados na `estrutura_padrao`.

A estrutura de _partials_ de arquivos SASS e Liquid varia de setup para setup, dependendo das necessidades do projeto. Arquivos padrão em todos os projetos estão demarcados abaixo:

```
.
├── assets                    # Folhas de estilo, scripts e recursos
    ├── fonts
    ├── images
    ├── javascripts
        └── store.js          # Script com as funções principais (`store` e `template_store`)
        └── variants.js       # Script de comportamento de variantes na página de produto.
    ├── sass
        ├── base              # Estilos base, variáveis e mixins (partials)
        ├── common            # Estilos comuns em todas as páginas (partials)
        ├── components        # Components, como formulários, carrosseis e o bloco de produto (partials).
        ├── pages             # Estilos específicos de páginas
            ├── account.scss
            ├── home_above.scss
            ├── home.css
            ├── login.scss
            ├── product_above.scss
            ├── product.scss
            ├── tag.scss
            └── search.scss
        ├── assets_above.scss # Estilos externos (antes da dobra)
        ├── assets.scss       # Estilos externos (depois da dobra)
        ├── main.scss         # Estilos comuns da loja (antes da dobra)
        └── style.scss        # Estilos comuns da loja (depois da dobra)
    └── stylesheets           # CSSes compilados (não alteramos eles diretamente)
├── liquids                   # As estruturas HTML das páginas
    ├── partials
        ├── common
            ├── header.liquid
            └── footer.liquid
        ├── product
            ├── images        # Estrutura da galeria de imagens dos produtos.
                └── ...
            ├── infos         # Informações básicas e formulário de compra
                └── ...
            ├── variants      # Estrutura das opções de atributos de produto.
                ├── _attributes.liquid
                ├── _variants.liquid
            └── _form_notify.liquid
    ├── account.liquid        # Minha Conta
    ├── cart_popup.liquid     # Conteúdo da popup do carrinho
    ├── home.liquid           # Capa
    ├── layout.liquid         # Estrutura básica (<head>, chamada de scripts, etc.)
    ├── login.liquid          # Login/Criar conta
    ├── page.liquid           # Páginas personalizadas do admin.
    ├── search.liquid         # Resultados de pesquisa (lista de produtos)
    └── tag.liquid            # Tag (lista de produtos)
├── @build                    # Submodule da Build utilizada em todos os projetos
├── @wiki                     # Submodule da Wiki do respectivo projeto com as orientações de cadastro
├── dependencies.js           # Controle de dependências do projeto em questão
└── package.json

```

- - -
