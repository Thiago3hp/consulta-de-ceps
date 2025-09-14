
async function Buscar_ceps(cep) {
    try {
        // Remove caracteres que não são numéros
        cep = cep.replace(/\D/g, '');
        
        // Verificar se o CEP tem 8 dígitos
        if (cep.length !== 8) {
            alert('CEP deve ter 8 dígitos!');
            return null;
        }
        
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Erro ao buscar o CEP:',error);
        alert('Erro ao buscaro CEp');
        return null;
    }
}
function limparLista(){
    const lista = document.getElementById('listaCeps');
    lista.innerHTML = '';
}

function criar_ItemCep(cepData) {
    const itemLista = document.createElement('li');
    itemLista.innerHTML = `
        <strong>CEP:</strong> ${cepData.cep}<br>
        <strong>Logradouro:</strong> ${cepData.logradouro || 'N/A'}<br>
        <strong>Bairro:</strong> ${cepData.bairro || 'N/A'}<br>
        <strong>Cidade:</strong> ${cepData.localidade}<br>
        <strong>Estado:</strong> ${cepData.uf}
    `;

    const lista = document.getElementById('listaCeps');
    lista.appendChild(itemLista);
}
async function  lista_cep() {
    const cepInput = document.getElementById('cepInput');
    const cep = cepInput.value.trim();
    if (!cep) {
        alert('Por favor, digite um CEP');
        return;
    }
    limparLista();
    const cepData = await Buscar_ceps(cep);
    if (!cepData || cepData.erro) {
        alert('CEP não encontrado ou erro na resposta');
        return;
    }
    criar_ItemCep(cepData)
    cepInput.value = '';
}

const button = document.getElementById('buscarBtn');
button.addEventListener('click', lista_cep);

document.getElementById('cepInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        lista_cep();
    }
});

