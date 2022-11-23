




- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/02-home.png)

# HOME

| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

## BANNER PRINCIPAL

***Informações:***

| Dúvida                          | Instrução                                                               |
| ------------------------------- | ----------------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                                 |
| **Onde será exibido**           | Home - Banner principal abaixo do header, ocupa 100% da largura da tela |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/editar?id=1)            |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                                          |
| ------------- | ------------------- | ------------------------------------------------------------------- |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 2280x1010 pixels                                  |
| **Título**    | :black_circle:      | Alt da imagem                                                       |
| **Subtítulo** | :large_blue_circle: | Colocar texto do botão, posição do texto (opções disponíveis abaixo) e cor de fundo do slider separados por pipe (\|) |
| **Descrição** | :large_blue_circle: | Colocar descrição do banner                                         |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba              |
| **URL**       | :large_blue_circle: | Link de direcionamento                                              |
| **Posição**   | :black_circle:      | `home-banner-principal`                                             |
| **Cor**       | :no_entry:          |                                                                     |

**Posições de texto possíveis para colocar no campo subtítulo:**

```md
left-top
left-center
left-bottom

center-top
center-center
center-bottom

right-top
right-center
right-bottom
```

**Exemplo de cadastro de subtítulo:** 

```markdown

CALL TO ACTION | left-center | #000

```

&nbsp;

## BANNER PRINCIPAL MOBILE

***Informações:***

| Dúvida                          | Instrução                                                            |
| ------------------------------- | -------------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                              |
| **Onde será exibido**           | Home - Mesma posição do fullbanner, só que para dispositíveis móveis |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/12)                  |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 768x600 pixels                       |
| **Título**    | :black_circle:      | Alt da imagem                                          |
| **Subtítulo** | :no_entry:          | Colocar texto do botão, posição do texto (opções disponíveis abaixo) e cor de fundo do slider separados por pipe (\|)                                                 |
| **Descrição** | :large_blue_circle: | Colocar descrição do banner                            |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba |
| **URL**       | :large_blue_circle: | Link de direcionamento                                 |
| **Posição**   | :black_circle:      | `home-banner-principal-mobile`                         |
| **Cor**       | :no_entry:          |                                                        |

**Posições de texto possíveis para colocar no campo subtítulo:**

```md
left-top
left-center
left-bottom

center-top
center-center
center-bottom

right-top
right-center
right-bottom
```

**Exemplo de cadastro de subtítulo:** 

```markdown

CALL TO ACTION | left-center | #000

```

&nbsp;

## BANNERS DE APOIO

***Informações:***

| Dúvida                          | Instrução                                          |
| ------------------------------- | -------------------------------------------------- |
| **Onde cadastrar**              | Banners                                            |
| **Onde será exibido**           | Home - Abaixo do fullbanner                        |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/3) |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 545x615 pixels                       |
| **Título**    | :black_circle:      | Alt da imagem                                          |
| **Subtítulo** | :no_entry:          |                                                        |
| **Descrição** | :large_blue_circle: | Texto que fica sobre a imagem em Mardown               |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba |
| **URL**       | :large_blue_circle: | Link de direcionamento                                 |
| **Posição**   | :black_circle:      | `home-banner-apoio`                                    |
| **Cor**       | :no_entry:          |                                                        |

&nbsp;

## BANNERS LADO A LADO

***Informações:***

| Dúvida                          | Instrução                                                         |
| ------------------------------- | ----------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                           |
| **Onde será exibido**           | Home - Banners que intercalam o lado. Abaixo dos banners de apoio |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/7)                |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 968x529 pixels                       |
| **Título**    | :black_circle:      | Alt da imagem                                          |
| **Subtítulo** | :no_entry:          |                                                        |
| **Descrição** | :large_blue_circle: | Texto que fica sobre a imagem em Mardown               |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba |
| **URL**       | :large_blue_circle: | Link de direcionamento                                 |
| **Posição**   | :black_circle:      | `home-banner-grid`                                     |
| **Cor**       | :no_entry:          |                                                        |

&nbsp;

## PRODUTOS

Obs: cada tag de tipo `home-produtos` cria um carrossel de produtos. O campo de título define o título do carrossel.

***Informações:***

| Dúvida                          | Instrução                                                              |
| ------------------------------- | ---------------------------------------------------------------------- |
| **Onde cadastrar**              | Tags                                                                   |
| **Onde será exibido**           | Home - Seções de produtos da home                                      |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/tags/editar?id=home-destaque) |

***Informações sobre os campos***

| Campo         | Funcional?          | Orientação                                                  |
| ------------- | ------------------- | ----------------------------------------------------------- |
| **Nome**      | :black_circle:      | Inserir nome da tag, que também será o link para a listagem |
| **Título**    | :large_blue_circle: | Inserir o texto que será exibido como título                |
| **Subtítulo** | :no_entry:          |                                                             |
| **Descrição** | :large_blue_circle: | Inserir o texto que será exibido como descrição             |
| **Tipo**      | :large_blue_circle: | `home-produtos`                                             |
| **Imagem**    | :no_entry:          |                                                             |

&nbsp;

## TÍTULO SEÇÃO INSTAGRAM 

***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Título da seção de instagram a cima do footer                    |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/editar?id=43)    |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                               |
| ------------- | ------------------- | -------------------------------------------------------- |
| **Imagem**    | :no_entry:          |                                                          |
| **Título**    | :black_circle:      | Não exibido no front                                     |
| **Subtítulo** | :no_entry:          |                                                          |
| **Descrição** | :large_blue_circle: | Título e subtítulo da seção, exemplo de cadastro a baixo |
| **Externo?**  | :no_entry:          |                                                          |
| **URL**       | :no_entry:          |                                                          |
| **Posição**   | :black_circle:      | `home-texto-instagem`                                    |
| **Cor**       | :no_entry:          |                                                          |

**Exemplo de cadastro da descrição**

```md

## [@seuinstagram](#)

Lorem ipsum

```
***
