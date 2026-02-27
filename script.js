function alternarCampos() {
    const tipo = document.getElementById('tipoAula').value;
    
    // Mostra/Esconde campos de Prática ou Teórica
    document.getElementById('campoPratica').style.display = tipo === 'Prática' ? 'block' : 'none';
    document.getElementById('campoTeorica').style.display = tipo === 'Teórica' ? 'block' : 'none';
    
    // Mostra/Esconde o novo campo de Temas apenas para Teórica
    document.getElementById('campoTemas').style.display = tipo === 'Teórica' ? 'block' : 'none';
}

function gerarProposta() {
    const cliente = document.getElementById('cliente').value;
    if (!cliente) { alert("Por favor, preencha o nome do cliente."); return; }

    const tipoAula = document.getElementById('tipoAula').value;
    let servicoDetalhado = "";

    if (tipoAula === 'Prática') {
        const categoria = document.getElementById('categoriaVeiculo').value;
        servicoDetalhado = `Aula Prática - Categoria ${categoria}`;
    } else {
        const nivel = document.getElementById('nivelTeorico').value;
        const tema = document.getElementById('temaAula').value;
        servicoDetalhado = `Aula Teórica (${nivel}) - Tema: ${tema}`;
    }

    const turmas = parseInt(document.getElementById('qtdTurmas').value);
    const alunosPorTurma = parseInt(document.getElementById('qtdAlunos').value);
    const totalAlunos = turmas * alunosPorTurma;
    const valorUnit = parseFloat(document.getElementById('valorHora').value) || 0;
    const impostoPercent = parseFloat(document.getElementById('imposto').value) || 0;

    const subtotal = totalAlunos * valorUnit;
    const totalComImposto = subtotal * (1 + (impostoPercent / 100));

    const dados = {
        cliente: cliente,
        servico: servicoDetalhado,
        turmas: turmas,
        totalAlunos: totalAlunos,
        valorUnit: valorUnit,
        totalGeral: totalComImposto
    };

    localStorage.setItem('propostaDados', JSON.stringify(dados));
    window.location.href = 'documento.html';
}