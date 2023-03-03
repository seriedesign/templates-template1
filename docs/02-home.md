- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/home.png)

| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

&nbsp;
  
## HOME

&nbsp;

&nbsp;

## BANNER PRINCIPAL

**_Informações:_**

| Dúvida                | Instrução                                                        |
| --------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**    | Banners                                                          |
| **Onde será exibido** | Banner principal abaixo do header, ocupa 100% da largura da tela |
| **Cadastro exemplo**  | [Admin](https://template1.vnda.dev/admin/banner/editar?id=1) / [Página](https://template1.vnda.dev/) |

&nbsp;

**_Orientações sobre os campos:_**

| Campo               | Funcional?          | Orientação                                                    |
| ------------------- | ------------------- | ------------------------------------------------------------- |
| **Imagem**          | :large_blue_circle: | Desktop: Dimensão sugerida 2280x1048 pixels | Mobile: Dimensão sugerida 800x1070 pixels                            |
| **Título**          | :black_circle:      | Alt da imagem                                                 |
| **Subtítulo**       | :large_blue_circle: | Título do botão e posição do texto do banner. Opções a baixo! |
| **Descrição**       | :large_blue_circle: | Título e descrição do banner                                  |
| **Externo?**        | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba        |
| **URL**             | :large_blue_circle: | Link de direcionamento                                        |
| **Posição Desktop** | :black_circle:      | `home-banner-principal`                                       |
| **Posição Mobile**  | :black_circle:      | `home-banner-principal-mobile`                                |
| **Cor**             | :no_entry:          |                                                               |

&nbsp;

**_Exemplo de subtítulo:_**

```md
CALL TO ACTION | left-center
```

**_Exemplo de descrição:_**

```md
\#\# Título do Banner

Descrição do banner alinhado à esquerda.
```

**OBSERVAÇÃO**: Obrigatório remover as barras antes dos jogos da velha (hashtag).

&nbsp;

**_Posições do botão possíveis para colocar no campo subtítulo:_**

- left-top
- left-center
- left-bottom

- center-top
- center-center
- center-bottom

- right-top
- right-center
- right-bottom

&nbsp;

&nbsp;

## BANNER DE CATEGORIA


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Lista de imagens de categoria, exibidos abaixo do banner principal |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/banner/editar?id=48) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 700x700 pixels                       |
| **Título**    | :black_circle:      | Alt da imagem (SEO)                                    |
| **Subtítulo** | :no_entry:          |                                                        |
| **Descrição** | :large_blue_circle: | Texto que fica sob a imagem em Mardown                 |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba |
| **URL**       | :large_blue_circle: | Link de direcionamento                                 |
| **Posição**   | :black_circle:      | `home-categoria`                                       |
| **Cor**       | :large_blue_circle: | Selecionar a cor do texto e do botão                   |

&nbsp;

&nbsp;

## BANNERS DE CONTEÚDO


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Banners de conteúdo geral, exibidos abaixo das categorias, um por linha, com texto e imagem lado a lado |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/banner/editar?id=51) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 1000x460 pixels                      |
| **Título**    | :black_circle:      | Alt da imagem (SEO)                                    |
| **Subtítulo** | :large_blue_circle: | Texto do botão Call to Action                          |
| **Descrição** | :large_blue_circle: | Texto exibido ao lado da imagem, em Markdown           |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba |
| **URL**       | :large_blue_circle: | Link de direcionamento                                 |
| **Posição**   | :black_circle:      | `home-banner-conteudo`                                 |
| **Cor**       | :large_blue_circle: | Selecionar a cor do texto e do botão                   |

&nbsp;

&nbsp;

## CARROSSÉIS DE PRODUTO


***Informações:***

| Dúvida                          | Instrução                              |
| ------------------------------- | -------------------------------------- |
| **Onde cadastrar**              | Tags                                   |
| **Onde será exibido**           | Carrosséis de produtos abaixo dos banners de Conteúdo. Cada tag gera um carrossel novo. Adicionar as tags nos produtos que devem aparecer em cada carrossel |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/tags?page=0&sortBy=name&orderBy=asc&type=home-produtos&name=&perPage=50) / [Página](https://template1.vnda.dev/) |


***Informações sobre os campos***


| Campo         | Funcional?          | Orientação                                                  |
| ------------- | ------------------- | ----------------------------------------------------------- |
| **Nome**      | :black_circle:      | Obrigatório no admin. Use para organização                  |
| **Título**    | :large_blue_circle: | Título exibido acima dos produtos no carrossel              |
| **Subtítulo** | :no_entry:          |                                                             |
| **Descrição** | :no_entry:          |                                                             |
| **Tipo**      | :black_circle:      | `home-produtos`                                             |
| **Imagem**    | :no_entry:          |                                                             |

&nbsp;

&nbsp;

## TEXTO DO INSTAGRAM


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Texto de título exibido acima dos posts do Instagram.            |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/banner/editar?id=43) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :no_entry:          |                                                        |
| **Título**    | :black_circle:      | Obrigatório no admin, sem reflexo na página            |
| **Subtítulo** | :no_entry:          |                                                        |
| **Descrição** | :large_blue_circle: | Texto exibido acima das imagens do Instagram           |
| **Externo?**  | :no_entry:          |                                                        |
| **URL**       | :no_entry:          |                                                        |
| **Posição**   | :black_circle:      | `home-texto-instagram`                                 |
| **Cor**       | :no_entry:          |                                                        |

***
