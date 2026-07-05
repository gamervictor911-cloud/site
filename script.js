// Função disparada ao enviar o formulário de revisão
function confirmarAgendamento(event) {
    event.preventDefault(); // Impede a página de recarregar

    // Pega os valores inseridos pelo usuário
    const nomeCliente = document.getElementById('nome').value;
    const modeloMoto = document.getElementById('moto').value;
    const dataAgendada = document.getElementById('data').value;
    const horarioAgendado = document.getElementById('horario').value;

    // Formata a data para exibir no padrão brasileiro (DD/MM/AAAA)
    const dataFormatada = dataAgendada.split('-').reverse().join('/');

    // Exibe a mensagem de sucesso na tela
    alert(`Sucesso, ${nomeCliente}!\nSua revisão para a moto ${modeloMoto} foi pré-agendada para o dia ${dataFormatada} às ${horarioAgendado}.\nAguardamos você!`);
    
    // Limpa o formulário após o envio
    document.getElementById('form-agendamento').reset();
}

// Função disparada ao clicar no botão de comprar produtos/peças
function adicionarAoCarrinho(nomeItem) {
    alert(`O item "${nomeItem}" foi adicionado ao seu carrinho de compras!`);
}