const nomes = ['Ana', 'João', 'Carlos'];

const lista = document.getElementById('lista-nomes');

nomes.forEach((nome, indice) => {
    console.log(`${indice}: ${nome}`);

    const item = document.createElement('li');
    item.textContent = `Olá, ${nome}! Seja bem-vinda(o)!`;
    lista.appendChild(item);
});
