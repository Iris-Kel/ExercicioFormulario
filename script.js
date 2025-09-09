const form = document.querySelector("#form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const fields = [
    { id: "nome", validador: notEmpty },
    { id: "sobrenome", validador: notEmpty },
    { id: "rg", validador: notEmpty },
    { id: "cpf", validador: notEmpty },
    { id: "email", validador: notEmpty },
    { id: "telefone", validador: notEmpty },
    { id: "logradouro", validador: notEmpty },
    { id: "endereco", validador: notEmpty },
    { id: "complemento", validador: notEmpty },
    { id: "cidade", validador: notEmpty },
    { id: "estado", validador: notEmpty },
    { id: "cep", validador: notEmpty },
    { id: "curso", validador: notEmpty },
    { id: "ano", validador: notEmpty },
  ];

  let allValid = true;

  fields.forEach((field) => {
    const input = document.getElementById(field.id);
    const inputBox = input.closest(".input_box");
    const erroSpan = inputBox ? inputBox.querySelector(".erro") : null;

    if (!erroSpan) return;

    erroSpan.textContent = "";
    inputBox.classList.remove("valid", "invalid");

    const result = field.validador(input.value);
    if (!result.isValid) {
      erroSpan.textContent = result.errorMensagem;
      inputBox.classList.add("invalid");
      allValid = false;
    } else {
      inputBox.classList.add("valid");
    }
  });


  const radios = document.getElementsByName("instrucao");
  const radioContainer = document.querySelector(".radio_container");
  const radioErro = radioContainer.querySelector(".erro");
  const selected = [...radios].find((r) => r.checked);
  
  if (!selected) {
    radioErro.textContent = "Selecione uma opção.";
    radioContainer.classList.add("invalid");
    allValid = false;
  } else {
    radioErro.textContent = "";
    radioContainer.classList.remove("invalid");
  }
});


function notEmpty(value) {
  return value.trim() === ""
    ? { isValid: false, errorMensagem: "Este campo é obrigatório." }
    : { isValid: true };
}
