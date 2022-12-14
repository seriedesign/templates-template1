


- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/produto.png)


| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

&nbsp;
  

## PRODUTO

&nbsp;

***Informações:***

| **Cadastro exemplo em staging** |
| ------------------------------- |
| [Admin](https://template1.vnda.dev/admin/produtos/editar?id=21) / [Página](https://template1.vnda.dev/produto/produto-teste-21) |

&nbsp;

***Orientações sobre os campos:***

## DESCRIÇÃO

Aceita Markdown

### COLLAPSES

- Os collapses são divididos por `- - -`
- O título dos collapses vai com `##` antes
- Modelo de descrição com collapses em Markdown:

```markdown

Ad duis nulla consectetur magna consequat incididunt non sit eu culpa officia consequat eiusmod. In dolor excepteur excepteur adipisicing non est nostrud nulla mollit elit amet elit nostrud. Ipsum veniam ut cupidatat duis commodo fugiat sunt irure amet irure proident pariatur dolor. Minim minim occaecat esse eu. Dolore cillum eiusmod et tempor velit id cupidatat eu exercitation irure anim. Aliqua amet est irure eiusmod pariatur sit elit occaecat non qui quis consequat quis sit.

- - -

##Título 1

Ad duis nulla consectetur magna consequat incididunt non sit eu culpa officia consequat eiusmod. In dolor excepteur excepteur adipisicing....

Ad duis nulla consectetur magna consequat incididunt non sit eu culpa officia consequat eiusmod. In dolor excepteur excepteur adipisicing....

- - -

##Título 2

Ad duis nulla consectetur magna consequat incididunt non sit eu culpa officia consequat eiusmod. In dolor excepteur excepteur adipisicing....

```

&nbsp;

## VARIANTES

### COR

Para mostrar a cor em quadradinho/bolinha no campo onde vai o nome da cor colocar o hexadecimal depois do título da cor divido por `|`

Exemplo: `Amarelo | #ECE681` 

### TAMANHO

Tamanho do produto

&nbsp;

&nbsp;

## GUIA DE MEDIDAS

***Informações:***

| Dúvida                          | Instrução                                                              |
| ------------------------------- | ---------------------------------------------------------------------- |
| **Onde cadastrar**              | Tags                                                                   |
| **Onde será exibido**           | Popup de guia de medidas na página de produto                          |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/tags/editar?id=guia-de-medidas-teste) |

***Informações sobre os campos***

| Campo         | Funcional?          | Orientação                                                  |
| ------------- | ------------------- | ----------------------------------------------------------- |
| **Nome**      | :black_circle:      | Inserir nome da tag, que também será o link para a listagem |
| **Título**    | :large_blue_circle: | Não será exibido no front                                   |
| **Subtítulo** | :no_entry:          |                                                             |
| **Descrição** | :no_entry:          | Conteúdo da coluna da direita da popup                      |
| **Tipo**      | :large_blue_circle: | `guia-de-medidas`                                           |
| **Imagem**    | :no_entry:          | Imagem da coluna da erquerda da popup                       |

&nbsp;

&nbsp;

## PRODUTOS RELACIONADOS

São um grupo de produtos agrupados por tag que são exibidos no final da página de produto

***Informações:***

| Dúvida                | Instrução                      |
| --------------------- | ------------------------------ |
| **Onde cadastrar**    | Tags                           |
| **Onde será exibido** | No final da interna de produto |

***Informações sobre os campos***

| Campo         | Funcional?          | Orientação                                                            |
| ------------- | ------------------- | --------------------------------------------------------------------- |
| **Nome**      | :black_circle:      | Inserir nome da tag                                                   |
| **Título**    | :large_blue_circle: | Inserir o título da sessão, se não tiver será 'Produtos Relacionados' |
| **Subtítulo** | :no_entry:          |                                                                       |
| **Descrição** | :no_entry:          |                                                                       |
| **Tipo**      | :large_blue_circle: | `relacionado`                                                         |
| **Imagem**    | :no_entry:          |                                                                       |

***
