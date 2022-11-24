const fs = require('fs');

function readFiles(dirname, onFileContent, onError) {
  fs.readdir(dirname, function(err, filenames) {
    if (err) {
      console.log('readdir error')
      onError(err);
      return;
    }

    filenames.forEach(function(filename) {
      if (filename.includes('.liquid')) {
        fs.readFile(dirname + filename, 'utf-8', function(err, content) {
          if (err) {
            console.log(`readFile error - ${filename}`)
            onError(err);
            return;
          }
  
          onFileContent(filename, content)
        })
      }
    })

  })
}

function getLiquidTags(content) {
  const results = [];
  const regex = /{%([^}]+)%}/g;
  let text = '';

  while(text = regex.exec(content)) {
    results.push(text[1]);
  }

  return results;
}

function handleLiquidTags(tag, filename) {
  // tags render, para novos arquivos a serem carregados
  if (tag.includes('render')) handleRenderTag(tag, filename)
  if (tag.includes('load_banners')) handleLoadBanners(tag, filename)
  if (tag.includes('load_products')) handleLoadProducts(tag, filename)
  if (tag.includes('load_tag')) handleLoadTags(tag, filename)
  if (tag.includes('load_menus')) handleLoadMenus(tag, filename)
}

function handleRenderTag(tag, filename) {
  const basePath = './liquids/';
  let filePath = '';
  let outerVariables = {};

  const tagData = tag.replace(/ /g, '').replace(/'/g, '').replace(/"/g, '').split(',');

  tagData.forEach(content => {
    if (content.includes('render') && !content.includes('product_block')) {
      filePath = `${basePath}${content.replace('render', '')}.liquid`;
      let pathSplit = filePath.split('/');
      pathSplit[pathSplit.length - 1] = `_${pathSplit[pathSplit.length - 1]}`
      filePath = pathSplit.join('/');

    } else if (content.includes(':')) {
      outerVariables[content.split(':')[0]] = content.split(':')[1]
    }
  })

  variablesData[`${filename}${filePath.split('/').pop()}`] = outerVariables;

  if (filePath != '' && filePath != ' ') {
    const content = fs.readFileSync(filePath, 'utf-8');
    const liquidTags = getLiquidTags(content);
    liquidTags.forEach(tag => { handleLiquidTags(tag, filename) })
  }
}

function handleLoadBanners(tag, filename) {
  let bannerPos = tag.split('position:').pop();
  if (bannerPos.includes(' ')) bannerPos = bannerPos.split(' ')[1];

  if (!bannerPos.includes(`'`) && !bannerPos.includes('"')) {
    for (const property in variablesData) {
      if (property.includes(filename)) {
        const data = variablesData[property];
        if (data[bannerPos]) {
          bannerPos = data[bannerPos]
        }
      }
    }
  }
  
  bannerPos = bannerPos.replace(/'/g, '').replace(/"/g, '');

  files.forEach(file => {
    if (file.name === filename) {

      file.content = file.content + `
&nbsp;

&nbsp;

## BANNER ${bannerPos}


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           |                                                                  |
| **Cadastro exemplo em staging** | [Admin](#) / [Página](#)                                         |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 2280x1200 pixels                     |
| **Título**    | :black_circle:      | Alt da imagem (SEO)                                    |
| **Subtítulo** | :no_entry:          |                                                        |
| **Descrição** | :large_blue_circle: | Texto que fica sobre a imagem em Mardown               |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba |
| **URL**       | :large_blue_circle: | Link de direcionamento                                 |
| **Posição**   | :black_circle:      | \`${bannerPos}\`                                |
| **Cor**       | :large_blue_circle: | Selecionar a cor do texto e do botão                   |
`
    }

  })

}

function handleLoadProducts(tag, filename) {
  let tagName = tag.split('tag:').pop();
  if (tagName.includes(' ')) tagName = tagName.split(' ')[1];

  if (!tagName.includes(`'`) && !tagName.includes('"') && tag.name !== 'tag.name') {
    for (const property in variablesData) {
      if (property.includes(filename)) {
        const data = variablesData[property];
        if (data[tagName]) {
          tagName = data[tagName]
        }
      }
    }
  }
  
  tagName = tagName.replace(/'/g, '').replace(/"/g, '');

  files.forEach(file => {
    if (file.name === filename) {

      file.content = file.content + `
&nbsp;

&nbsp;

## PRODUTOS ${tagName}


***Informações:***

| Dúvida                          | Instrução                              |
| ------------------------------- | -------------------------------------- |
| **Onde cadastrar**              | Tags                                   |
| **Onde será exibido**           |                                        |
| **Cadastro exemplo em staging** | [Admin](#) / [Página](#)               |


***Informações sobre os campos***


| Campo         | Funcional?          | Orientação                                                  |
| ------------- | ------------------- | ----------------------------------------------------------- |
| **Nome**      | :black_circle:      | \`${tagName}\` |
| **Título**    | :large_blue_circle: | Inserir o texto que será exibido                            |
| **Subtítulo** | :no_entry:          |                                                             |
| **Descrição** | :no_entry:          |                                                             |
| **Tipo**      | :no_entry:          |                                                             |
| **Imagem**    | :no_entry:          |                                                             |
`
    }

  })
}

function handleLoadMenus(tag, filename) {
  let menuPos = tag.split('position:').pop();
  if (menuPos.includes(' ')) menuPos = menuPos.split(' ')[1];

  if (!menuPos.includes(`'`) && !menuPos.includes('"') && tag.name !== 'tag.name') {
    for (const property in variablesData) {
      if (property.includes(filename)) {
        const data = variablesData[property];
        if (data[menuPos]) {
          menuPos = data[menuPos]
        }
      }
    }
  }
  
  menuPos = menuPos.replace(/'/g, '').replace(/"/g, '');

  files.forEach(file => {
    if (file.name === filename) {

      file.content = file.content + `
&nbsp;

&nbsp;

## MENU ${menuPos}


***Informações:***

| Dúvida                          | Instrução                         |
| ------------------------------- | --------------------------------- |
| **Onde cadastrar**              | Menu                              |
| **Onde será exibido**           | Menus principais do lado esquerdo |
| **Níveis**                      | 1 nível                           |
| **Cadastro exemplo em staging** | [Admin](#) / [Página](#)          |


***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                           |
| ------------- | ------------------- | ---------------------------------------------------- |
| **Título**    | :black_circle:      | Título do menu                                       |
| **Tooltip**   | :no_entry:          |                                                      |
| **Descrição** | :no_entry:          |                                                      |
| **Posição**   | :black_circle:      | \`${menuPos}\`              |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do menu deve abrir em outra aba |
| **URL**       | :black_circle:      | Link de direcionamento                               |
`
    }

  })
}

function handleLoadTags(tag, filename) {
  let tagType = tag.split('types:').pop();
  tagType = tagType.split('type:').pop();
  tagType = tagType.split('name:').pop();
  tagType = tagType.split('names:').pop();

  if (tagType.includes(' ')) tagType = tagType.split(' ')[1];

  if (!tagType.includes(`'`) && !tagType.includes('"') && tag.name !== 'tag.name') {
    for (const property in variablesData) {
      if (property.includes(filename)) {
        const data = variablesData[property];
        if (data[tagType]) {
          tagType = data[tagType]
        }
      }
    }
  }
  
  tagType = tagType.replace(/'/g, '').replace(/"/g, '');

  files.forEach(file => {
    if (file.name === filename) {

      file.content = file.content + `
&nbsp;

&nbsp;

## TAG DO TIPO ${tagType}


***Informações:***

| Dúvida                          | Instrução                              |
| ------------------------------- | -------------------------------------- |
| **Onde cadastrar**              | Tags                                   |
| **Onde será exibido**           |                                        |
| **Cadastro exemplo em staging** | [Admin](#) / [Página](#)               |


***Informações sobre os campos***


| Campo         | Funcional?          | Orientação                                                  |
| ------------- | ------------------- | ----------------------------------------------------------- |
| **Nome**      | :black_circle:      | Obrigatório no admin, sem reflexo na página                 |
| **Título**    | :large_blue_circle: | Inserir o texto que será exibido                            |
| **Subtítulo** | :no_entry:          |                                                             |
| **Descrição** | :no_entry:          |                                                             |
| **Tipo**      | :black_circle:      | \`${tagType}\` |
| **Imagem**    | :no_entry:          |                                                             |
`
    }

  })
}

function handlePagesFile(content) {
  const tags = getLiquidTags(content);
  let count = 4;
  
  tags.forEach(tag => {
    if (tag.includes('render')) {

      // Pega o nome das páginas nos arquivos principais
      const tagData = tag.replace(/ /g, '').replace(/'/g, '').replace(/"/g, '').split(',');
      const filename = `${tagData[0].split('/').pop()}.liquid`;

      files.push({ name: filename, content: '' })
      variablesData[filename] = {}

      // busca o conteúdo principal da página
      const content = fs.readFileSync(`./liquids/partials/pages/_${filename}`, 'utf-8');
      const liquidTags = getLiquidTags(content);
      liquidTags.forEach(tag => { handleLiquidTags(tag, filename) })

      files.forEach(file => {
        if (filename === file.name) {
          count = count + 1;
          writeNewMarkdown(file.name, file.content, count)
        }
      })
    }
  })
}

function writeNewMarkdown(filename, content, customCount) {
  const baseDir = './documentation/';

  const subtitles = `
| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

&nbsp;
  `

  let productBaseText = ''

  if (filename === 'product.liquid') {
    productBaseText = `

***Informações:***


| **Cadastro exemplo em staging**    |
| ---------------------------------- |
| [Admin](#) / [Página](#) |


&nbsp;


***Orientações sobre os campos:***


## DESCRIÇÃO

Aceita Markdown


##### COLLAPSES


- Os collapses são divididos por \`- - -\`
- O título dos collapses vai com \`##\` antes
- Modelo de descrição com collapses em Markdown:


\`\`\`markdown

Ad duis nulla consectetur magna consequat incididunt non sit eu culpa officia consequat eiusmod. In dolor excepteur excepteur adipisicing non est nostrud nulla mollit elit amet elit nostrud. Ipsum veniam ut cupidatat duis commodo fugiat sunt irure amet irure proident pariatur dolor. Minim minim occaecat esse eu. Dolore cillum eiusmod et tempor velit id cupidatat eu exercitation irure anim. Aliqua amet est irure eiusmod pariatur sit elit occaecat non qui quis consequat quis sit.

- - -

## Título 1

Ad duis nulla consectetur magna consequat incididunt non sit eu culpa officia consequat eiusmod. In dolor excepteur excepteur adipisicing....

Ad duis nulla consectetur magna consequat incididunt non sit eu culpa officia consequat eiusmod. In dolor excepteur excepteur adipisicing....

- - -

## Título 2

Ad duis nulla consectetur magna consequat incididunt non sit eu culpa officia consequat eiusmod. In dolor excepteur excepteur adipisicing....


\`\`\`

- - -


&nbsp;


## VARIANTES


##### COR


Para mostrar a cor em quadradinho/bolinha no campo onde vai o nome da cor colocar o hexadecimal depois do título da cor divido por \`|\`

Exemplo: \`Amarelo | #ECE681\`

`
  }

  let count = customCount || 1;
  switch (filename) {
    case 'home.liquid':
      count = 2
      break;
    case 'tag.liquid':
      count = 3
      break;
    case 'product.liquid':
      count = 4
      break;
  
    default:
      count = customCount || 1
      break;
  }

  const fileContent = `${subtitles}\n\n## ${filename.split('.')[0].toUpperCase()}${productBaseText}\n\n${content}`

  return fs.writeFile(`${baseDir}${("0" + count).slice(-2)}-${filename.replace('.liquid', '')}.md`, fileContent, function(err) { console.log(err) })
}

// ===============================================

let files = [];
let variablesData = {};

readFiles('./liquids/',

  function(filename, content) {

    if (filename.includes('page.liquid')) {
      handlePagesFile(content)
    }

    if (filename.includes('home.liquid') || filename.includes('product.liquid') || filename.includes('tag.liquid') || filename.includes('layout.liquid')) {
      const liquidTags = getLiquidTags(content);

      files.push({ name: filename, content: '' })
      variablesData[filename] = {}

      liquidTags.forEach(tag => { handleLiquidTags(tag, filename) })

      files.forEach(file => {
        if (filename === file.name) {
          writeNewMarkdown(file.name, file.content)
        }
      })
    }

  },
  
  function(err) { console.log(err) }

);
