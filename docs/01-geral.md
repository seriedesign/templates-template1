




- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/01-geral.png)

# GERAL

| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

## POPUP DE NEWSLETTER

***Observações:***

Criar formulário no [Admin](https://template1.vnda.dev/admin/config/mensagens-e-avisos/forms) com o assunto `newsletter`.

***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Banner principal abaixo do header, ocupa 100% da largura da tela |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/16)              |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                                 |
| ------------- | ------------------- | ---------------------------------------------------------- |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 550x680 pixels                           |
| **Título**    | :black_circle:      | Não exibido no front                                       |
| **Subtítulo** | :no_entry:          |                                                            |
| **Descrição** | :large_blue_circle: | Texto da popup                                             |
| **Externo?**  | :no_entry:          | Selecionar se o link do banner deve abrir em outra aba     |
| **URL**       | :no_entry:          |                                                            |
| **Posição**   | :black_circle:      | `newsletter-popup`                                         |
| **Cor**       | :large_blue_circle: | Opcional, se selecionado irá mudar a cor de fundo da popup |

**Obs**: Caso deseje trocar o texto após o envio do formulário, separar os dois textos com `---` o campo descrição. O segundo texto (abaixo da divisão) será exibido somente se o formulário de newsletter for enviado corretamente.

&nbsp;

### HEADER

## MENU PRINCIPAL

***Informações:***

| Dúvida                          | Instrução                                           |
| ------------------------------- | --------------------------------------------------- |
| **Onde cadastrar**              | Menu                                                |
| **Onde será exibido**           | Menu principal no header                            |
| **Níveis**                      | 3 níveis                                            |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/navegacao) |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                           |
| ------------- | ------------------- | ---------------------------------------------------- |
| **Título**    | :black_circle:      | Título do menu                                       |
| **Tooltip**   | :no_entry:          |                                                      |
| **Descrição** | :no_entry:          |                                                      |
| **Posição**   | :black_circle:      | `principal`                                          |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do menu deve abrir em outra aba |
| **URL**       | :black_circle:      | Link de direcionamento                               |

&nbsp;

## BANNERS MENU PRINCIPAL

***Informações:***

| Dúvida                          | Instrução                                           |
| ------------------------------- | --------------------------------------------------- |
| **Onde cadastrar**              | Banners                                             |
| **Onde será exibido**           | Banners no submenu do header, no máximo 3           |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/37) |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 400x300 pixels                       |
| **Título**    | :black_circle:      | Alt da imagem                                          |
| **Subtítulo** | :no_entry:          |                                                        |
| **Descrição** | :large_blue_circle: | Texto abaixo da imagem em Mardown                      |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba |
| **URL**       | :large_blue_circle: | Link de direcionamento                                 |
| **Posição**   | :black_circle:      | `geral-menu-[titulo-do-menu]`                          |
| **Cor**       | :no_entry:          |                                                        |

&nbsp;

## BANNER FAIXA TOPO


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Banner principal abaixo do header, ocupa 100% da largura da tela |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/editar?id=44)    |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :no_entry:          |                                                        |
| **Título**    | :black_circle:      | Controle interno                                       |
| **Subtítulo** | :large_blue_circle: | Cor do texto em hex                                    |
| **Descrição** | :large_blue_circle: | Texto que fica sobre a imagem em Mardown               |
| **Externo?**  | :no_entry:          |                                                        |
| **URL**       | :no_entry:          |                                                        |
| **Posição**   | :black_circle:      | `geral-faixa-topo`                                     |
| **Cor**       | :large_blue_circle: | Cor do fundo                                           |

&nbsp;

### RODAPÉ

## LINKS

Menu; posição [`footer`](https://template1.vnda.dev/admin/navegacao)

***Informações:***

| Dúvida                          | Instrução                                           |
| ------------------------------- | --------------------------------------------------- |
| **Onde cadastrar**              | Menu                                                |
| **Onde será exibido**           | Menu do rodapé                                      |
| **Níveis**                      | 2 nível                                             |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/navegacao) |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                           |
| ------------- | ------------------- | ---------------------------------------------------- |
| **Título**    | :black_circle:      | Título do menu                                       |
| **Tooltip**   | :no_entry:          |                                                      |
| **Descrição** | :no_entry:          |                                                      |
| **Posição**   | :black_circle:      | `footer`                                             |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do menu deve abrir em outra aba |
| **URL**       | :black_circle:      | Link de direcionamento                               |

Obs:

- Itens do primeiro nível do menu definem o título de um bloco de links
- Submenus definem os links de cada bloco.

&nbsp;

## REDES SOCIAIS

***Informações:***

| Dúvida                          | Instrução                                           |
| ------------------------------- | --------------------------------------------------- |
| **Onde cadastrar**              | Menu                                                |
| **Onde será exibido**           | Redes sociais do rodapé                             |
| **Níveis**                      | 1 nível                                             |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/navegacao) |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                           |
| ------------- | ------------------- | ---------------------------------------------------- |
| **Título**    | :black_circle:      | define o nome do link                                |
| **Tooltip**   | :large_blue_circle: | define o ícone que aparece                           |
| **Descrição** | :no_entry:          |                                                      |
| **Posição**   | :black_circle:      | `social`                                             |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do menu deve abrir em outra aba |
| **URL**       | :black_circle:      | Link de direcionamento                               |

**Opções de ícones para as redes sociais:**

- `instagram`
- `pinterest`
- `facebook`
- `messenger`
- `whatsapp`
- `twitter`
- `youtube`
- `vimeo`
- `flickr`

&nbsp;

## CNPJ DA LOJA

***Informações:***

| Dúvida                          | Instrução                                           |
| ------------------------------- | --------------------------------------------------- |
| **Onde cadastrar**              | Banners                                             |
| **Onde será exibido**           | Texto que contém o cnpj no rodapé                   |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/13) |

***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                      |
| ------------- | ------------------- | ------------------------------- |
| **Imagem**    | :no_entry:          |                                 |
| **Título**    | :black_circle:      | Não exibido no front            |
| **Subtítulo** | :large_blue_circle: | Define o texto exibido no front |
| **Descrição** | :no_entry:          |                                 |
| **Externo?**  | :no_entry:          |                                 |
| **URL**       | :no_entry:          |                                 |
| **Posição**   | :black_circle:      | `geral-infos-loja`              |
| **Cor**       | :no_entry:          |                                 |

&nbsp;

## NEWSLETTER RODAPÉ


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Newsletter no rodapé                                             |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/midias/editar?id=16)    |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :no_entry:          |                                                        |
| **Título**    | :black_circle:      | Não exibido no front                                   |
| **Subtítulo** | :large_blue_circle: | Título da seção                                        |
| **Descrição** | :no_entry:          |                                                        |
| **Externo?**  | :no_entry:          |                                                        |
| **URL**       | :no_entry:          |                                                        |
| **Posição**   | :black_circle:      | `newsletter-rodape`                                    |
| **Cor**       | :no_entry:          |                                                        |v

***
