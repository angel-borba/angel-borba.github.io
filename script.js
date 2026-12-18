document.addEventListener("DOMContentLoaded", () => {
  const btnCopiar = document.getElementById("btnCopiarEmail");

  if (btnCopiar) {
    btnCopiar.addEventListener("click", () => {
      navigator.clipboard.writeText("ads.angel.1984@gmail.com").then(() => {
        btnCopiar.textContent = "✓ E-mail Copiado!";
        btnCopiar.style.backgroundColor = "#22c55e";

        setTimeout(() => {
          btnCopiar.textContent = "Copiar E-mail";
          btnCopiar.style.backgroundColor = "#a855f7";
        }, 2500);
      });
    });
  }
});
