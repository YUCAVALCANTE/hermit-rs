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

// Parte 2: procurar pelo nome.
fn quantidade(pecas: &[Peca], nome: &str) -> Option<u32> {
    for p in pecas {
        if p.nome == nome {
            return Some(p.qtd);
        }
    }
    None // procurou tudo e não achou: ausência explícita
}
