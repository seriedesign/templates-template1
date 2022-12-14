


- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/home.png)



| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

&nbsp;
  

## GERAL


&nbsp;

&nbsp;

## CABEÇALHO - FAIXA DE TEXTO NO TOPO


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | No topo do Cabeçalho do site, em todas as paginas                |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/banner/editar?id=44) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :no_entry:          |                                                        |
| **Título**    | :black_circle:      | Obrigatório no admin, sem reflexo na página            |
| **Subtítulo** | :no_entry:          |                                                        |
| **Descrição** | :large_blue_circle: | Texto exibido na faixa, em Markdown                    |
| **Externo?**  | :no_entry:          |                                                        |
| **URL**       | :no_entry:          |                                                        |
| **Posição**   | :black_circle:      | `geral-faixa-topo`                                     |
| **Cor**       | :large_blue_circle: | Cor de fundo da faixa do topo                          |

&nbsp;

&nbsp;

## CABEÇALHO - MENU PRINCIPAL


***Informações:***

| Dúvida                          | Instrução                         |
| ------------------------------- | --------------------------------- |
| **Onde cadastrar**              | Menu                              |
| **Onde será exibido**           | Menu do cabeçalho do site, exibido abaixo da logo |
| **Níveis**                      | 3 níveis                          |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/navegacao) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                                        |
| ------------- | ------------------- | ----------------------------------------------------------------- |
| **Título**    | :black_circle:      | Título do menu                                                    |
| **Tooltip**   | :large_blue_circle: | Opcional. Hexadecimal de cor, para alterar a cor do texto do menu |
| **Descrição** | :no_entry:          |                                                                   |
| **Posição**   | :black_circle:      | `principal`                                                       |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do menu deve abrir em outra aba              |
| **URL**       | :black_circle:      | Link de direcionamento                                            |

&nbsp;

&nbsp;

## CABEÇALHO - BANNER DOS SUBMENUS


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Banners exibidos junto do submenu de cada um dos menus principais. Estes banners são opcionais |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/banner/editar?id=37) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida 400x300 pixels                       |
| **Título**    | :black_circle:      | Alt da imagem (SEO)                                    |
| **Subtítulo** | :no_entry:          |                                                        |
| **Descrição** | :large_blue_circle: | Texto exibido abaixo da imagem, em Markdown            |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do banner deve abrir em outra aba |
| **URL**       | :large_blue_circle: | Link de direcionamento                                 |
| **Posição**   | :black_circle:      | Utiliza o próprio nome do menu principal que esse banner se refere. O nome do menu deve ser em minúsculo, sem acentos, espaços devem ser substituídos por hífen (`-`). Exemplos: `geral-menu-nome-do-menu`, `geral-menu-colecao` |
| **Cor**       | :no_entry:          |                                                        |

&nbsp;

&nbsp;

## RODAPÉ - MENU DO RODAPÉ


***Informações:***

| Dúvida                          | Instrução                         |
| ------------------------------- | --------------------------------- |
| **Onde cadastrar**              | Menu                              |
| **Onde será exibido**           | Lista de menus exibidos na esquerda do rodapé |
| **Níveis**                      | 2 níveis                           |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/navegacao) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                           |
| ------------- | ------------------- | ---------------------------------------------------- |
| **Título**    | :black_circle:      | Título do menu                                       |
| **Tooltip**   | :no_entry:          |                                                      |
| **Descrição** | :no_entry:          |                                                      |
| **Posição**   | :black_circle:      | `rodape`                                             |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do menu deve abrir em outra aba |
| **URL**       | :black_circle:      | Link de direcionamento                               |

&nbsp;

&nbsp;

## RODAPÉ - TÍTULO DO FORMULÁRIO DE NEWSLETTER

***Observações:***

Criar formulário no [Admin](https://template1.vnda.dev/admin/config/mensagens-e-avisos/forms) com o assunto `newsletter`.


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Título exibido acima do campo de e-mail para cadastro na Newsletter |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/banner/editar?id=56) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :no_entry:          |                                                        |
| **Título**    | :black_circle:      | Obrigatório no admin, sem reflexo na página            |
| **Subtítulo** | :large_blue_circle: | Título da página                                       |
| **Descrição** | :no_entry:          |                                                        |
| **Externo?**  | :no_entry:          |                                                        |
| **URL**       | :no_entry:          |                                                        |
| **Posição**   | :black_circle:      | `rodape-newsletter`                                    |
| **Cor**       | :large_blue_circle: | Selecionar a cor do texto e do botão                   |

&nbsp;

&nbsp;

## RODAPÉ - REDES SOCIAIS


***Informações:***

| Dúvida                          | Instrução                         |
| ------------------------------- | --------------------------------- |
| **Onde cadastrar**              | Menu                              |
| **Onde será exibido**           | Ícones de redes sociais, exibidos abaixo do formulário de Newsletter do rodapé |
| **Níveis**                      | 1 nível                           |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/navegacao) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***

| Campo         | Funcional?          | Orientação                                           |
| ------------- | ------------------- | ---------------------------------------------------- |
| **Título**    | :black_circle:      | Nome da rede social                                  |
| **Tooltip**   | :large_blue_circle: | Nome do ícone que deve ser exibido para esta rede social. Ver abaixo lista de ícones previstos |
| **Descrição** | :no_entry:          |                                                      |
| **Posição**   | :black_circle:      | `social`                                             |
| **Externo?**  | :large_blue_circle: | Selecionar se o link do menu deve abrir em outra aba |
| **URL**       | :black_circle:      | Link de direcionamento                               |

***Opções de ícones para as redes sociais:***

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

&nbsp;

## RODAPÉ - INFORMAÇÕES LEGAIS DA LOJA


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | Espaço para Razão Social e CPNJ da marca, exibidos no final do rodapé do site |
| **Cadastro exemplo em staging** | [Admin](https://template1.vnda.dev/admin/banner/editar?id=13) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :no_entry:          |                                                        |
| **Título**    | :black_circle:      | Obrigatório no admin, sem reflexo no front             |
| **Subtítulo** | :large_blue_circle: | Texto exibido no rodapé                                |
| **Descrição** | :no_entry:          |                                                        |
| **Externo?**  | :no_entry:          |                                                        |
| **URL**       | :no_entry:          |                                                        |
| **Posição**   | :black_circle:      | `geral-infos-loja`                                     |
| **Cor**       | :no_entry:          |                                                        |

&nbsp;

&nbsp;

## CARRINHO - INFORMAÇÃO DE FRETE GRÁTIS


***Informações:***

| Dúvida                          | Instrução                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| **Onde cadastrar**              | Banners                                                          |
| **Onde será exibido**           | No carrinho da loja. Caso adicionado, exibe a barra de Frete Grátis, considerando o valor passado nos campos deste banner. **IMPORTANTE**: Não tem relação com promoção de frete grátis! Esta banner é somente para exibir a informação no carrinho de uma promoção que deve ser criada separadamente |
| **Cadastro exemplo em staging** | [Admin](#) / [Página](https://template1.vnda.dev/) |


***Orientações sobre os campos:***


| Campo         | Funcional?          | Orientação                                             |
| ------------- | ------------------- | ------------------------------------------------------ |
| **Imagem**    | :no_entry:          |                                                        |
| **Título**    | :black_circle:      | Obrigatório no admin, sem reflexo na página            |
| **Subtítulo** | :large_blue_circle: | Informar aqui o valor definido como limite Frete Grátis |
| **Descrição** | :no_entry:          |                                                        |
| **Externo?**  | :no_entry:          |                                                        |
| **URL**       | :no_entry:          |                                                        |
| **Posição**   | :black_circle:      | `frete-gratis`                                         |
| **Cor**       | :no_entry:          |                                                        |

&nbsp;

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

***
