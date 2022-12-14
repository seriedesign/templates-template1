


- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/tag.png)


| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

&nbsp;
  

## LISTAGEM


&nbsp;

&nbsp;


## TÍTULO, IMAGEM E DESCRIÇÃO DA LISTAGEM


***Informações:***

| Dúvida                          | Instrução                              |
| ------------------------------- | -------------------------------------- |
| **Onde cadastrar**              | Tags (**na própria tag responsável pela listagem**) |
| **Onde será exibido**           | Conteúdo de cabeçalho para a Listagem de produtos da tag |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/tags/editar?id=tag-teste) / [Página](https://template1.vnda.dev/tag-teste) |


***Informações sobre os campos***


| Campo         | Funcional?          | Orientação                                                  |
| ------------- | ------------------- | ----------------------------------------------------------- |
| **Nome**      | :black_circle:      | Inserir nome da tag, que também será o link para a listagem |
| **Título**    | :large_blue_circle: | Título da tag, exibido abaixo da imagem (se esta for adicionada abaixo) |
| **Subtítulo** | :no_entry:          |                                                             |
| **Descrição** | :large_blue_circle: | Opcional. Texto descritivo, exibido abaixo do título da listagem |
| **Tipo**      | :no_entry:          |                                                             |
| **Imagem**    | :large_blue_circle: | Imagem exibida no topo da listagem. Dimensões sugeridas: 1920x400 pixels |

&nbsp;

&nbsp;


## FILTRO DE COR

Gerado de forma automática. Primeiro atributo, cadastrado nas variantes dos produtos.

&nbsp;

&nbsp;

## FILTRO DE TAMANHO

Gerado de forma automática. Segundo atributo, cadastrado nas variantes dos produtos.

&nbsp;

&nbsp;

## FILTRO DE TECIDO

Gerado de forma automática. Terceiro atributo, cadastrado nas variantes dos produtos.

&nbsp;

&nbsp;

## FILTRO DE CATEGORIA

***Informações:***

| Dúvida                          | Instrução                              |
| ------------------------------- | -------------------------------------- |
| **Onde cadastrar**              | Tags                                   |
| **Onde será exibido**           | Opções de categorias para filtragem dos produtos. Criar quantas tags de categoria forem necessárias e adicionar nos produtos correspondentes a cada uma delas |


***Informações sobre os campos***


| Campo         | Funcional?          | Orientação                                                  |
| ------------- | ------------------- | ----------------------------------------------------------- |
| **Nome**      | :black_circle:      | Inserir nome da tag, que também será o link para a listagem |
| **Título**    | :large_blue_circle: | Inserir o texto que será exibido no filtro e na listagem    |
| **Subtítulo** | :no_entry:          |                                                             |
| **Descrição** | :no_entry:          |                                                             |
| **Tipo**      | :large_blue_circle: | `categoria`                                                 |
| **Imagem**    | :no_entry:          |                                                             |

&nbsp;

&nbsp;


## FILTRO DE ORDENAÇÃO

Estes filtros são padrão da plataforma, gerados de forma automática:
- Mais recentes
- Mais antigos
- Menor preço
- Maior preço

&nbsp;

&nbsp;

## FILTRO DE PREÇO


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Opções de faixa de preço, exibidos nos filtros da listagem       |
| **Cadastro exemplo em staging** | [Admin](#) / [Página](https://template1.vnda.dev/tag-teste) |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 2280x1200 pixels                     |
| **Título**    | :black_circle:      | Alt da imagem (SEO)                                    |
| **Subtítulo** | :no_entry:          |                                                        |
| **Descrição** | :large_blue_circle: | Texto que fica sobre a imagem em Mardown               |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba |
| **URL**       | :large_blue_circle: | Link de direcionamento                                 |
| **Posição**   | :black_circle:      | `filtro-preco`                                         |
| **Cor**       | :large_blue_circle: | Selecionar a cor do texto e do botão                   |

***
