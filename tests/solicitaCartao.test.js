// ==========================================
// IDENTIFICAÇÃO DO GRUPO
// ==========================================

// Informe o número do grupo:
const grupo = "GRUPO 12";

// Informe os nomes completos dos integrantes:
const integrantes = [
  "Jefferson da Rocha Teodoro",
  "Thalis Leandro Bezerra de Lima",
  "Genildo da Silva Ferreira",
  "Thalyson de Sousa Batista Maia"
];

console.log(`Executando testes do ${grupo}`);
console.log(`Integrantes: ${integrantes.join(", ")}`);

// ==========================================
// TESTES AUTOMATIZADOS
// ==========================================

const { solicitarCartao } = require("../src/solicitaCartao");
const { consultarInadimplencia } = require("../src/consultaCliente");

jest.mock("../src/consultaCliente");

describe("solicitarCartao", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Validação da idade", () => {
    test("deve lançar exceção quando a idade for inferior a 18 anos", () => {
      expect(() =>
        solicitarCartao("João Silva", 17, "12345678900", 3000)
      ).toThrow("Idade inválida");
    });

    test("deve lançar exceção quando a idade não for um número inteiro", () => {
      expect(() =>
        solicitarCartao("João Silva", 18.5, "12345678900", 3000)
      ).toThrow("Idade inválida");
    });

    test("não deve consultar inadimplência quando a idade for inválida", () => {
      expect(() =>
        solicitarCartao("João Silva", 16, "12345678900", 3000)
      ).toThrow("Idade inválida");
      expect(() =>
        solicitarCartao("João Silva", 20.3, "12345678900", 3000)
      ).toThrow("Idade inválida");
      expect(consultarInadimplencia).not.toHaveBeenCalled();
    });

    test("deve permitir prosseguir para a análise quando a idade for igual a 18 anos", () => {
      consultarInadimplencia.mockReturnValue(false);

      const resultado = solicitarCartao("Maria Souza", 18, "12345678900", 2000);

      expect(consultarInadimplencia).toHaveBeenCalledTimes(1);
      expect(resultado.modalidade).toBe("Padrão");
      expect(resultado.limite).toBe(1500);
    });
  });

  describe("Consulta de inadimplência", () => {
    test("deve negar a solicitação quando o cliente for inadimplente", () => {
      consultarInadimplencia.mockReturnValue(true);

      const resultado = solicitarCartao(
        "Carlos Oliveira",
        30,
        "11122233344",
        3000
      );

      expect(resultado).toEqual({
        nome: "Carlos Oliveira",
        modalidade: "Não aprovado",
        limite: 0,
        motivo: "Cliente possui inadimplência"
      });
    });

    test("deve encaminhar o CPF corretamente para a função de consulta", () => {
      consultarInadimplencia.mockReturnValue(false);
      const cpf = "99988877766";

      solicitarCartao("Ana Costa", 25, cpf, 2000);

      expect(consultarInadimplencia).toHaveBeenCalledWith(cpf);
    });

    test("deve impedir a aprovação mesmo quando a renda permitir cartão Premium", () => {
      consultarInadimplencia.mockReturnValue(true);

      const resultado = solicitarCartao(
        "Pedro Santos",
        40,
        "55566677788",
        10000
      );

      expect(resultado).toEqual({
        nome: "Pedro Santos",
        modalidade: "Não aprovado",
        limite: 0,
        motivo: "Cliente possui inadimplência"
      });
    });
  });

  describe("Análise da renda", () => {
    beforeEach(() => {
      consultarInadimplencia.mockReturnValue(false);
    });

    test("deve reprovar cliente adimplente com renda inferior a R$ 1.500", () => {
      const resultado = solicitarCartao(
        "Lucas Lima",
        22,
        "12312312312",
        1499.99
      );

      expect(resultado).toEqual({
        nome: "Lucas Lima",
        modalidade: "Não aprovado",
        limite: 0,
        motivo: "Renda insuficiente"
      });
    });

    test("deve aprovar modalidade Padrão com renda exatamente igual a R$ 1.500", () => {
      const resultado = solicitarCartao(
        "Fernanda Alves",
        28,
        "12312312312",
        1500
      );

      expect(resultado).toEqual({
        nome: "Fernanda Alves",
        modalidade: "Padrão",
        limite: 1500,
        motivo: "Solicitação aprovada"
      });
    });

    test("deve aprovar modalidade Padrão com renda de R$ 4.999,99", () => {
      const resultado = solicitarCartao(
        "Rafael Mendes",
        35,
        "12312312312",
        4999.99
      );

      expect(resultado).toEqual({
        nome: "Rafael Mendes",
        modalidade: "Padrão",
        limite: 1500,
        motivo: "Solicitação aprovada"
      });
    });

    test("deve aprovar modalidade Premium com renda exatamente igual a R$ 5.000", () => {
      const resultado = solicitarCartao(
        "Juliana Rocha",
        31,
        "12312312312",
        5000
      );

      expect(resultado).toEqual({
        nome: "Juliana Rocha",
        modalidade: "Premium",
        limite: 10000,
        motivo: "Solicitação aprovada"
      });
    });

    test("deve aprovar modalidade Premium com renda superior a R$ 5.000", () => {
      const resultado = solicitarCartao(
        "Bruno Martins",
        45,
        "12312312312",
        8500
      );

      expect(resultado).toEqual({
        nome: "Bruno Martins",
        modalidade: "Premium",
        limite: 10000,
        motivo: "Solicitação aprovada"
      });
    });
  });

  describe("Retorno da função", () => {
    beforeEach(() => {
      consultarInadimplencia.mockReturnValue(false);
    });

    test("deve retornar um objeto contendo os campos nome, modalidade, limite e motivo", () => {
      const resultado = solicitarCartao("Camila Dias", 27, "44455566677", 3000);

      expect(resultado).toHaveProperty("nome");
      expect(resultado).toHaveProperty("modalidade");
      expect(resultado).toHaveProperty("limite");
      expect(resultado).toHaveProperty("motivo");
    });

    test("deve remover os espaços em branco no início e no final do nome", () => {
      const resultado = solicitarCartao(
        "  Gabriel Ferreira  ",
        29,
        "44455566677",
        2500
      );

      expect(resultado.nome).toBe("Gabriel Ferreira");
    });
  });
});
