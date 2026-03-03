const numeros = [1, 4, 7, 10, 13, 16];

let contador = 0;

numeros.forEach(num => {
    if (num % 2 === 0) {
        contador++;
    }
});

console.log(`Quantidade de números pares: ${contador}`);

// Exibir na página
const resultado = document.getElementById('resultado');
resultado.textContent = `Quantidade de números pares: ${contador}`;


