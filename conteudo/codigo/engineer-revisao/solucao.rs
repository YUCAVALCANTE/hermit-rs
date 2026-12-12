struct Registro {
    codigo: String,
    quantidade: u32,
}

fn buscar(registros: &[Registro], codigo: &str) -> Option<u32> {
    for r in registros {
        if r.codigo == codigo {
            return Some(r.quantidade);
        }
    }
    None
}

fn relatorio(registros: &[Registro]) -> (u32, u32) {
    // peça que não aparece no registro conta como zero, em vez de derrubar o relatório
    let engrenagens = buscar(registros, "ENG-7").unwrap_or(0);
    let rotores = buscar(registros, "ROT-9").unwrap_or(0);
    (engrenagens, rotores)
}
