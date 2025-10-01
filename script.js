function formatar(comando, valor = null) {
    document.execCommand(comando, false, valor);
}

// Nova função para inserir a linha
function inserirLinha() {
    document.execCommand('insertHTML', false, '<hr>');
}