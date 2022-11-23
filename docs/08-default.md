




- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/08-default.png)

# PÁGINA PADRÃO

| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

***Observações:***

Posem ser cadastradas quantas páginas padrão quiser, apenas substituir o slug. E cadastrar os banners com o slug da página.

&nbsp;

***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Páginas                                                          |
| **Onde será exibido**           | Página padrão                                                    |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/paginas/editar?id=pagina-padrao) / [Página](https://template1.vnda.dev/p/pagina-padrao) |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Titulo**    | :black_circle:      | Titulo da página                                       |
| **Url**       | :black_circle:      | `pagina-padrao`                                        |
| **Descrição** | :no_entry:          |                                                        |
| **Descrição** | :black_circle:      | `.`                                                    |

&nbsp;

## TOPO

***Informações:***

| Dúvida                          | Instrução                                        |
| ------------------------------- | ------------------------------------------------ |
| **Onde cadastrar**              | Banners                                          |
| **Onde será exibido**           | Topo do layout padrão das páginas institucionais |
| **Cadastro exemplo em staging** | [Admin](#)                                       |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                            |
| ------------- | ------------------- | ----------------------------------------------------- |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 1920x270 pixels                     |
| **Título**    | :black_circle:      | Alt da imagem                                         |
| **Subtítulo** | :large_blue_circle: | Título do banner                                      |
| **Descrição** | :large_blue_circle: | Texto que fica sobre a imagem em Mardown              |
| **Externo?**  | :no_entry:          |                                                       |
| **URL**       | :no_entry:          |                                                       |
| **Posição**   | :black_circle:      | `[slug-da-pagina]-titulo`. Ex: `pagina-padrao-titulo` |
| **Cor**       | :large_blue_circle: | Selecionar a cor do texto                             |

***Observações***
- Caso não tenha nada no campo subtítulo, irá pegar o título da página

&nbsp;

## CONTEÚDO

***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Banner principal abaixo do header, ocupa 100% da largura da tela |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/editar?id=47)    |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                                |
| ------------- | ------------------- | --------------------------------------------------------- |
| **Imagem**    | :no_entry:          |                                                           |
| **Título**    | :black_circle:      | Não exibido no front                                      |
| **Subtítulo** | :large_blue_circle: | Título do texto centralizado                              |
| **Descrição** | :large_blue_circle: | Texto da página, aceita markdown                          |
| **Externo?**  | :no_entry:          |                                                           |
| **URL**       | :no_entry:          |                                                           |
| **Posição**   | :black_circle:      | `[slug-da-pagina]-conteudo`. Ex: `pagina-padrao-conteudo` |
| **Cor**       | :no_entry:          |                                                           |

&nbsp;

## BANNERS LADO A LADO

***Informações:***

| Dúvida                          | Instrução                                                      |
| ------------------------------- | -------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                        |
| **Onde será exibido**           | Banners que intercalam o lado. Abaixo dos banners de apoio     |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/editar?id=40)  |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                                      |
| ------------- | ------------------- | --------------------------------------------------------------- |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 968x529 pixels                                |
| **Título**    | :black_circle:      | Alt da imagem                                                   |
| **Subtítulo** | :large_blue_circle: | Título do botão                                                 |
| **Descrição** | :large_blue_circle: | Texto que fica ao lado da imagem em Mardown                     |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba          |
| **URL**       | :large_blue_circle: | Link de direcionamento                                          |
| **Posição**   | :black_circle:      | `[slug-da-pagina]-banner-grid`. Ex: `pagina-padrao-banner-grid` |
| **Cor**       | :no_entry:          |                                                                 |

***
