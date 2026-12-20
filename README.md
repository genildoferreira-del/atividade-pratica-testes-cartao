# Atividade Prática – Testes Automatizados de Solicitação de Cartão de Crédito

## Identificação do Grupo

**GRUPO 12**

### Integrantes
- Jefferson da Rocha Teodoro — Matrícula: 2025014000
- Thalis Leandro Bezerra de Lima — Matrícula: 2025014171
- Genildo da Silva Ferreira — Matrícula: 2025013782
- Thalyson de Sousa Batista Maia — Matrícula: 2025014206

## 1. Cenário

Uma instituição financeira disponibiliza uma aplicação responsável por analisar solicitações de cartão de crédito. A função `solicitarCartao()`, implementada no arquivo `src/solicitaCartao.js`, recebe quatro parâmetros:

- `nome`: nome completo do solicitante;
- `idade`: idade do solicitante;
- `cpf`: CPF do solicitante;
- `renda`: renda mensal do solicitante.

A aplicação realiza inicialmente uma validação da idade. Em seguida, consulta um sistema externo para verificar se o cliente possui registros de inadimplência. Essa consulta é realizada pela função `consultarInadimplencia()`, definida em `src/consultaCliente.js`.

A aprovação e a modalidade do cartão são determinadas pelas seguintes regras:

| Condição | Resultado | Limite |
|---|---|---:|
| Idade inferior a 18 anos | Exceção: idade inválida | — |
| Idade não inteira | Exceção: idade inválida | — |
| Cliente inadimplente | Não aprovado | R$ 0 |
| Cliente adimplente, renda inferior a R$ 1.500 | Não aprovado | R$ 0 |
| Cliente adimplente, renda de R$ 1.500 até R$ 4.999,99 | Padrão | R$ 1.500 |
| Cliente adimplente, renda igual ou superior a R$ 5.000 | Premium | R$ 10.000 |

## 2. Testes Implementados

### A. Validação da idade
1. Solicitação com idade inferior a 18 anos provoca a exceção esperada.
2. Solicitação com idade não inteira provoca a exceção esperada.
3. Consulta de inadimplência não é executada quando a idade é inválida.
4. Solicitação com idade igual a 18 anos pode prosseguir para a análise.

### B. Consulta de inadimplência
1. Simulação de cliente inadimplente com solicitação negada.
2. Verificação de que o CPF informado é encaminhado corretamente para a função de consulta.
3. Verificação de que a inadimplência impede a aprovação mesmo com renda para cartão Premium.

### C. Análise da renda
1. Reprovação de cliente adimplente com renda inferior a R$ 1.500.
2. Aprovação da modalidade Padrão com renda exatamente igual a R$ 1.500.
3. Aprovação da modalidade Padrão com renda de R$ 4.999,99.
4. Aprovação da modalidade Premium com renda exatamente igual a R$ 5.000.
5. Aprovação da modalidade Premium com renda superior a R$ 5.000.

### D. Retorno da função
1. Objeto retornado contém os campos `nome`, `modalidade`, `limite` e `motivo`.
2. Espaços em branco no início e no final do nome são removidos.

## 3. Tecnologias e Recursos Utilizados

- **Jest** para criação e execução dos testes automatizados.
- **Mock** para isolar a função `consultarInadimplencia()`.
- **Prettier** para padronização e formatação do código JavaScript.

## 4. Como Executar os Testes

### 1. Clonar o repositório
```bash
git clone [https://github.com/genildoferreira-del/atividade-pratica-testes-cartao.git](https://github.com/genildoferreira-del/atividade-pratica-testes-cartao.git)
cd atividade-pratica-testes-cartao
```

### 2. Instalar as dependências
```bash
npm install
```

### 3. Executar os testes com relatório de cobertura
```bash
npm test -- --coverage
```

### 4. Verificar a formatação do código (Prettier)
```bash
npx prettier --check tests/solicitaCartao.test.js
```