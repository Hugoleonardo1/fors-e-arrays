function gerarQuadrados() {
  const container = document.getElementById("container");
  const numero = document.getElementById("numero").value;

  container.innerHTML = "";

  for (let i = 0; i < numero; i++) {
    const quadrado = document.createElement("div");
    quadrado.className = "quadrado";
    container.appendChild(quadrado);
  }
}
