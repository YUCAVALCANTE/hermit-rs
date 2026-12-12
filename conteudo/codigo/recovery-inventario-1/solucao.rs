// Projeto I: o inventário da estação Nacre.

struct Peca {
    nome: String,
    qtd: u32,
}

// Parte 1: soma das quantidades.
fn total(pecas: &[Peca]) -> u32 {
    let mut soma = 0;
    for p in pecas {
        soma += p.qtd; // só lê cada peça: o empréstimo &[Peca] basta
    }
    soma
}
