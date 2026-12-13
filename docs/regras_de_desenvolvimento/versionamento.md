# Git e Versionamento

## Objetivo
Estabelecer regras para utilização do Git, permitindo que os integrantes trabalhem simultaneamente sem comprometer o código desenvolvido pelo outro.

## Regras

- Todo desenvolvimento deve ser realizado em uma branch separada da branch principal (`main`).
- Cada integrante deve utilizar uma branch própria para suas atividades.
- Evitar realizar alterações diretamente na `main`.
- Utilizar commits frequentes, com mensagens objetivas que descrevam as alterações realizadas.
- Antes de iniciar uma nova atividade, atualizar a branch local com as alterações mais recentes da `main`.
- Após concluir e testar uma funcionalidade, solicitar a integração das alterações por meio de um merge.
- Resolver possíveis conflitos antes de concluir a integração.
- A branch principal deve permanecer estável e conter apenas código integrado e validado.

## Organização das branches

Exemplo de estrutura:

```text
main
├── backend
└── frontend
```

Cada integrante trabalha exclusivamente em sua respectiva branch, integrando suas alterações à `main` após a conclusão das atividades.

## Fluxo de trabalho

1. Atualizar a branch principal com as alterações mais recentes.
2. Criar ou atualizar a branch individual.
3. Desenvolver e testar as funcionalidades.
4. Realizar commits das alterações.
5. Integrar a branch à `main` por meio de merge.
6. Verificar se a integração não causou problemas.
7. Atualizar a branch individual para continuar o desenvolvimento.

## Padrão de commits

As mensagens devem ser curtas e descrever claramente a alteração realizada.

**Exemplos:**

- `feat: adicionar cadastro de produtos`
- `fix: corrigir validacao de formulario`
- `docs: atualizar documentacao da api`
- `style: ajustar layout da pagina inicial`
- `refactor: organizar conexao com banco`

## Responsabilidades

Cada integrante deve manter sua branch atualizada, testar suas alterações e comunicar modificações que possam afetar o trabalho do outro.