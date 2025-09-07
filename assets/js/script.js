const btn = document.getElementById('btn');
btn.addEventListener("click", async (event) => {
    const cidade = document.getElementById('cidade').value.trim();
    const tamanho = document.getElementById("tamanho").value.trim();
    const custo = document.getElementById("custo").value.trim();
    const respostaDiv = document.getElementById('resposta');
                

                
    respostaDiv.innerText = '';
    btn.disabled = true;
    btn.textContent = 'Consultando...';

    if (!cidade || !tamanho) {
        respostaDiv.innerText = 'Por favor, preencha todos os campos.';
        btn.disabled = false;
        btn.textContent = 'Perguntar';
        return;
    }

    const pergunta = `Se meu telhado tem ${tamanho}m² de área, eu moro em ${cidade} e o custo da água é R$${custo} por litro, qual a quantidade de água que consigo armazenar, como posso usar essa água e qual seria a economia em dinheiro?`;
                
    try {
        const resp = await fetch('http://localhost:3001/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question: pergunta })
        });
        respostaDiv.innerHTML = "";

        const data = await resp.json();
        if (data) {
            respostaDiv.style.width = "600px";
            respostaDiv.style.textAlign = "start";
            respostaDiv.innerHTML = `<b>Resposta:</b><br>${data.answer || data.error}`;
        }
    } catch (error) {
            respostaDiv.innerText = 'Erro ao buscar resposta.';
    }
    btn.disabled = false;
    btn.textContent = 'Perguntar';
});  