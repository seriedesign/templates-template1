




- ![Computer](../images/prints/computer.png)
  - ![Print](../images/prints/03-tag.png)

# TAG

| Ícone               | Legenda                                            |
| ------------------- | -------------------------------------------------- |
| :large_blue_circle: | Campo funcional                                    |
| :no_entry:          | Não possui o campo ou apenas para controle interno |
| :black_circle:      | Campo obrigatório no admin                         |

&nbsp;

***Informações:***

| **Cadastro exemplo em staging** |
| ------------------------------- |
| [Admin](https://template1.vnda.dev/admin/tags/editar?id=sapatos) / [Página](https://template1.vnda.dev/sapatos) |

&nbsp;

## FILTROS

### ATRIBUTO 1 - COR
Primeiro atributo dos produtos da lista.

### ATRIBUTO 2 - TAMANHO
Segundo atributo dos produtos da lista.

### ATRIBUTO 3 - TECIDO
Terceiro atributo dos produtos da lista.

### CATEGORIA
Tag: Tipo [`categoria`](https://template1.vnda.dev/admin/tags/editar?id=sapatos).
Adicionar o tipo na tag conforme exemplo: `categoria`.

### ORDENAÇÃO
- Mais recentes
- Mais antigos
- Menor preço
- Maior preço

### PREÇO
Menor e maior preço dos produtos da tag.

&nbsp;

## TAG FLAG

***Informações:***

| Dúvida                          | Instrução                                               |
| ------------------------------- | ------------------------------------------------------- |
| **Onde cadastrar**              | Tags                                                    |
| **Onde será exibido**           | Como uma ***flag*** no produto da listagem e na interna |
| **Cadastro exemplo em staging** | [Admin](https://scrubstore.vnda.dev/admin/tags/editar?id=flag-teste)|

***Informações sobre os campos***

| Campo         | Funcional?          | Orientação                                                  |
| ------------- | ------------------- | ----------------------------------------------------------- |
| **Nome**      | :black_circle:      | Inserir nome da tag                                         |
| **Título**    | :no_entry:          | Texto da flag                                               |
| **Subtítulo** | :no_entry:          | Inserir o texto que será exibido, seguindo markdown abaixo  |
| **Descrição** | :no_entry:          |                                                             |
| **Tipo**      | :large_blue_circle: | `flag`                                                      |
| **Imagem**    | :large_blue_circle: | Dimensão sugerida: 250x250 pixels                           |


**Exemplo de cadastro da descrição**

```md

texto: #fff

fundo: #07081C

posição: topo esquerda

```

**Posições disponíveis**

- topo direita
- topo centro
- topo esquerda
- base direita
- base centro
- base esquerda


***
