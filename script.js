const titulo = document.getElementById('titulo');
const descricao = document.getElementById('descricao');
const data = document.getElementById('data');
const addBtn = document.getElementById('addBtn');
const listaEntradas = document.getElementById('listaEntradas');
const installBtn = document.getElementById('installBtn');

let entradas = JSON.parse(localStorage.getItem('entradas')) || [];

//1 mostra as entradas que vão ser adicionadas
function renderizarEntradas() {
    listaEntradas.innerHTML = '';

    entradas.forEach((entrada) => {
        const li = document.createElement('li');

        li.innerHTML = `
            <h3>${entrada.titulo}</h3>
            <p>${entrada.descricao}</p>
            <small>${entrada.data}</small>
            <br>
            <button class='deleteBtn' onclick='deletarEntrada(${entrada.id})'>
            Deletar
            </button>
        `;
        
        listaEntradas.appendChild(li);
    });
}

//2 adicionar novas entradas
addBtn.addEventListener('click', () => {
    if (!titulo.value || !descricao.value || !data.value) return;

    const novaEntrada = {
        id: Date.now(),
        titulo: titulo.value,
        descricao: descricao.value,
        data: data.value,
    };

    entradas.push(novaEntrada);
    localStorage.setItem(
        'entradas',
         JSON.stringify(entradas)
        );

        renderizarEntradas();
        titulo.value = '';
        descricao.value = '';
        data.value = '';
});

//3 remover as entradas
function deletarEntrada(id) {
    entradas = entradas.filter(
        (entrada) => entrada.id !== id
    );

    localStorage.setItem(
        'entradas',
        JSON.stringify(entradas)
    );

    renderizarEntradas();
}

//4 instalar o app
let deferredPrompt;

window.addEventListener(
    'beforeinstallprompt',
     (e) => {
     e.preventDefault();
        deferredPrompt = e;

     installBtn.style.display = 'block';
    }
);

installBtn.addEventListener(
    'click', 
    async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        installBtn.style.display = 'none';
    }
);
