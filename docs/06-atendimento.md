




- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/06-atendimento.png)

# PÁGINA DE ATENDIMENTO

| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Páginas                                                          |
| **Onde será exibido**           | Página de atendimento                                            |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/paginas/editar?id=atendimento) / [Página](https://template1.vnda.dev/p/atendimento) |

&nbsp;

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Titulo**    | :black_circle:      | Titulo da página                                       |
| **Url**       | :black_circle:      | `atendimento`                                          |
| **Descrição** | :no_entry:          |                                                        |
| **Descrição** | :black_circle:      | `.`                                                    |

&nbsp;

## FORMULÁRIO DE CONTATO

Criar formulário no [Admin](https://template1.vnda.dev/admin/config/mensagens-e-avisos/forms) com o assunto `contato`.

&nbsp;

## TOPO

***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Topo do layout padrão das páginas institucionais                 |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/editar?id=20)    |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                               |
| ------------- | ------------------- | ---------------------------------------- |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 1920x270 pixels        |
| **Título**    | :black_circle:      | Alt da imagem                            |
| **Subtítulo** | :large_blue_circle: | Título do banner                         |
| **Descrição** | :large_blue_circle: | Texto que fica sobre a imagem em Mardown |
| **Externo?**  | :no_entry:          |                                          |
| **URL**       | :no_entry:          |                                          |
| **Posição**   | :black_circle:      | `atendimento-titulo`                     |
| **Cor**       | :large_blue_circle: | Selecionar a cor do texto e do botão     |

***Observações***

- Pode ter mais de um banner por página
- Caso não tenha nada no campo subtítulo, irá pegar o título da página

&nbsp;

## CONTEÚDO

***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Conteúdo da página de atendimento                                |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/editar?id=17)    |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                           |
| ------------- | ------------------- | ------------------------------------ |
| **Imagem**    | :no_entry:          |                                      |
| **Título**    | :black_circle:      | Não exibido no front                 |
| **Subtítulo** | :large_blue_circle: | Título da tab                        |
| **Descrição** | :large_blue_circle: | Conteúdo da tab                      |
| **Externo?**  | :no_entry:          |                                      |
| **URL**       | :large_blue_circle: | Colocar nome da ancora para a tab    |
| **Posição**   | :black_circle:      | `atendimento-conteudo`               |
| **Cor**       | :no_entry:          |                                      |

***Observações***

- Aceita vários banners.
- Cada banner será uma tab.
- O nome da âncora da URL deve ser único e nunca se repetir.
***
