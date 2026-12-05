function myFunction() {
    document.getElementById("text").innerHTML = "Eu também não sei sua senha 😄";
}

document.getElementById("switch").addEventListener("click", () => {
  document.documentElement.classList.toggle("light");
});

document.getElementById("form-login").addEventListener("submit", (event) => {
  event.preventDefault();
  // DEMO: simulação sem autenticação real. A verificação de verdade
  // precisa ser feita em um servidor (etapa 2 do projeto).
  window.location.href = "enter.html";
});
