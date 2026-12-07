// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando: Vanessa Moreira
// ==========================================================================

// 1. CONSTANTES

const PRECO_ADULTO = 2500;
const PRECO_CRIANCA = 1500;
const MAXIMO_PESSOAS = 10;

const formulario = document.querySelector("form");

const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const telefone = document.querySelector("#telefone");
const data = document.querySelector("#data");
const adultos = document.querySelector("#adultos");
const criancas = document.querySelector("#criancas");
const encontro = document.querySelector("#wncontro");
const comentarios = document.querySelector("#comentarios");
const termos = document.querySelector("#termos");

const total = document.querySelector("#total");
const tituloInscricoes = document.querySelector("#titulo-inscricoes");
const semInscricoes = document.querySelector("#sem-inscricoes");
const listaInscricoes = document.querySelector("#lista-inscricoes");
const mensagem = document.querySelector("#mensagem");

// 2. ARRAY PARA GUARDAR INSCRIÇÕES
const inscricoes = [];

// 3. FUNÇÃO PARA VALIDAR NOME
function validarNome(nome) {
  if (nome.trim().length < 3) {
    return "Escrevam o nome completo (pelo menos 3 letras).";
  }

  return "";
}

// 4. FUNÇÃO PARA VALIDAR EMAIL
function validarEmail(emailInserido) {
  const email = emailInserido.trim();

  if (email === "") {
    return "Introduza o email.";
  }

  if (email.includes(" ")) {
    return "O email não pode conter espaços.";
  }

  const arroba = email.indexOf("@");

  if (arroba < 1 || ponto < arroba + 2 || ponto === email.length -1) {
    return "Introduza um email válido.";
  }
  return "";
}

// 5. FUNÇÃO PARA VALIDAR TELEFONE
function validarTelefone(telefone) {
  if (telefone.length !== 7) {
    return "O telefone deve ter 7 digítos.";
  }

  return "";
}

// 6. FUNÇÃO PARA VALIDAR DATA
// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

// A partir daqui, o código é vosso.

function validarData(data) {
  if (data === "") {
    return "Escolha uma data.";
  }

  if (data < hojeEmTexto()) {
    return "A data não pode estar no passado.";
  }

  return "";
}

// 7. FUNÇÃO PARA VALIDAR ADULTOS
function validarAdultos(numero) {
  if (!Number.isInteger(Number(numero))) {
    return "Introduza um número inteiro";
  }
  if (Number(numero) < 1 || Number(numero) > MAXIMO_PESSOAS) {
    return "O número de adultos deve estar entre 1 a 10.";
  }

  return "";
}

// 8. FUNÇÃO PARA VALIDAR CRIANÇA
function validarCrianca(crianca) {
  if (!Number.isInteger(Number(numero))) {
    return "Introduza um número inteiro.";
  }
  if (Number(numero) < 0 || Number(numero) > MAXIMO_PESSOAS) {
    return "O número de crianças deve estar entre 0 a 10.";
  }

  return "";
}

// 9. FUNÇÃO PARA VALIDAR ENCONTRO
function validarPontoEncontro(pontoEncontro) {
  if (pontoEncontro === "") {
    return "Escolha um PONTO de encontro.";
  }

  return "";
}

// 10. FUNÇÃO PARA VALIDAR CONDIÇÕES
function validarTermos(termos) {
  if (!termos) {
    return "Deve aceitar as condições.";
  }

  return "";
}

// 11. FUNÇÃO PARA MOSTRAR ERROS
function mostrarErro(campo, erro) {
  const paragrafo = document.querySelector(`"#erro-${campo.id}"`);

  paragrafo.textContent = erro;

  if (erro !== "") {
    campo.setAttribute("aria-invalid", "true");
  } else {
    campo.removeAttribute("aria-invalid");
  }

}

// 12. FUNÇÃO PARA CALCULAR O PREÇO
function calcularTotal(){
  const adultos = Number(campoAdultos.value);
  const criancas = Number(campoCriancas.value);

  const pessoas = adultos + criancas;

  let valor = adultos * PRECO_ADULTO + criancas * PRECO_CRIANCA;

  if (pessoas >= PESSOAS_COM_DESCONTO) {
    valor = valor - valor * DESCONTO;
  }

  if (validarAdultos(campoAdultos.value) !== "" || validarCrianca(campoCriancas.value) !== "" || pessoas > MAXIMO_PESSOAS) {
    total.textContent = "-";
    return;
  }
  total.textContent = valor.toFixed(0);
}

