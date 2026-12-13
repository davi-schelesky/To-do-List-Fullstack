# Documentação da API

## Objetivo
Padronizar a comunicação entre Backend e Frontend, garantindo que ambos os integrantes conheçam a estrutura dos dados enviados e recebidos pela API.

## Regras

- Toda rota da API deve ser documentada em um arquivo Markdown.
- Especificar o método HTTP utilizado (`GET`, `POST`, `PUT`, `PATCH` ou `DELETE`).
- Informar o endereço da rota e sua finalidade.
- Documentar os parâmetros necessários, quando existentes.
- Especificar o formato JSON recebido pela API (request).
- Especificar o formato JSON retornado pela API (response).
- Documentar os possíveis códigos de status HTTP e mensagens de erro.
- Sempre atualizar a documentação quando houver alterações nos contratos da API.

## Modelo de documentação

### Rota: Cadastrar produto

**Método:** `POST`

**Endpoint:** `/api/produtos`

**Descrição:** Cadastra um novo produto no sistema.

**JSON enviado (Request):**

```json
{
  "nome": "Teclado",
  "quantidade": 10,
  "preco": 99.90
}
```

**JSON retornado (Response):**

```json
{
  "sucesso": true,
  "mensagem": "Produto cadastrado com sucesso",
  "dados": {
    "id": 1,
    "nome": "Teclado",
    "quantidade": 10,
    "preco": 99.90
  }
}
```

**Status HTTP:**
- `201 Created`: cadastro realizado com sucesso.
- `400 Bad Request`: dados enviados inválidos.
- `500 Internal Server Error`: erro interno do servidor.

## Responsabilidades

**Backend:**
- Documentar as rotas desenvolvidas.
- Informar os formatos de entrada e saída.
- Comunicar alterações nos contratos da API.

**Frontend:**
- Utilizar os formatos documentados para realizar as requisições.
- Tratar corretamente os dados e as respostas recebidas.
- Comunicar incompatibilidades ou necessidades de alteração.

## Regra de integração
Nenhuma alteração na estrutura de dados da API deve ser realizada sem atualizar a documentação e comunicar o outro integrante.