fn etiquetar(caixas: Vec<String>) -> (Vec<String>, usize) {
    let mut prontas = Vec::new();
    for mut caixa in caixas { // cada caixa muda de dono: sai do vetor antigo e entra no novo
        caixa.push_str("-OK");
        prontas.push(caixa);
    }
    let quantidade = prontas.len();
    (prontas, quantidade) // devolver é passar a posse de volta para quem chamou
}
