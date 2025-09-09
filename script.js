document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("cadastroForm");
    const get = (id) => document.getElementById(id);
  
    function clearErrors() {
      document.querySelectorAll(".erro").forEach((s) => (s.textContent = ""));
      document
        .querySelectorAll(".input_with_icon")
        .forEach((div) => div.classList.remove("error"));
    }
  
    function setError(inputOrContainer, msg) {
      const field =
        (inputOrContainer.closest && inputOrContainer.closest(".input_field")) ||
        inputOrContainer.parentElement ||
        inputOrContainer;
      const span = field.querySelector(".erro");
      const inputWrap =
        field.querySelector(".input_with_icon") || field;
      if (span) span.textContent = msg;
      if (inputWrap.classList) inputWrap.classList.add("error");
    }
  
    const apenasLetras = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
    const regexCPFFormato = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    const regexTelefone = /^\(\d{2}\)\d{5}-\d{4}$/;
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexCEP = /^\d{5}-\d{3}$/;
  
    function cpfIsValid(cpfStr) {
      const cpf = cpfStr.replace(/\D/g, "");
      if (cpf.length !== 11) return false;
      if (/^(\d)\1{10}$/.test(cpf)) return false;
      let soma = 0;
      for (let i = 0; i < 9; i++) soma += parseInt(cpf[i]) * (10 - i);
      let d1 = (soma * 10) % 11;
      if (d1 === 10) d1 = 0;
      if (d1 !== parseInt(cpf[9])) return false;
  
      soma = 0;
      for (let i = 0; i < 10; i++) soma += parseInt(cpf[i]) * (11 - i);
      let d2 = (soma * 10) % 11;
      if (d2 === 10) d2 = 0;
      return d2 === parseInt(cpf[10]);
    }
  
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();
      let ok = true;
  
      form
        .querySelectorAll("input[required], select[required], textarea[required]")
        .forEach((el) => {
          if (el.type === "radio") return;
          if (!String(el.value).trim()) {
            setError(el, "Campo obrigatório.");
            ok = false;
          }
        });
  
      const radios = form.querySelectorAll('input[name="escolaridade"]');
      const algumMarcado = Array.from(radios).some((r) => r.checked);
      if (!algumMarcado) {
        setError(radios[0], "Selecione uma opção.");
        ok = false;
      }
  
      const letrasCampos = [
        ["primeiroNome", "Digite apenas letras."],
        ["ultimoNome", "Digite apenas letras."],
        ["cidade", "Digite apenas letras."],
      ];
      letrasCampos.forEach(([id, msg]) => {
        const el = get(id);
        if (el && el.value && !apenasLetras.test(el.value)) {
          setError(el, msg);
          ok = false;
        }
      });
  
      const curso = get("curso");
      if (curso.value && !apenasLetras.test(curso.value)) {
        setError(curso, "Digite apenas letras.");
        ok = false;
      }
  
      const rg = get("rg");
      if (rg.value && !/^\d{5,14}$/.test(rg.value)) {
        setError(rg, "RG deve conter somente números (5 a 14 dígitos).");
        ok = false;
      }
  
      const cpf = get("cpf");
      if (cpf.value) {
        if (!regexCPFFormato.test(cpf.value)) {
          setError(cpf, "Use o formato 000.000.000-00.");
          ok = false;
        } else if (!cpfIsValid(cpf.value)) {
          setError(cpf, "CPF inválido.");
          ok = false;
        }
      }
  
      const telefone = get("telefone");
      if (telefone.value && !regexTelefone.test(telefone.value)) {
        setError(telefone, "Telefone inválido. Use (99)99999-9999.");
        ok = false;
      }
  
      const email = get("email");
      if (email.value && !regexEmail.test(email.value)) {
        setError(email, "E-mail inválido.");
        ok = false;
      }
  
      const cep = get("cep");
      if (cep.value && !regexCEP.test(cep.value)) {
        setError(cep, "CEP inválido (00000-000).");
        ok = false;
      }
  
      const logradouro = get("logradouro");
      if (!logradouro.value) {
        setError(logradouro, "Selecione uma opção.");
        ok = false;
      }
      const estado = get("estado");
      if (!estado.value) {
        setError(estado, "Selecione um estado.");
        ok = false;
      }
  
      const ano = get("anoConclusao");
      if (ano.value) {
        const n = parseInt(ano.value, 10);
        const min = parseInt(ano.min || "1900", 10);
        const max = parseInt(ano.max || "2099", 10);
        if (isNaN(n) || n < min || n > max) {
          setError(ano, `Ano deve estar entre ${min} e ${max}.`);
          ok = false;
        }
      }
  
      if (ok) {
        alert("Formulário válido! Pronto para enviar.");
        form.reset();
      }
    });
  });  