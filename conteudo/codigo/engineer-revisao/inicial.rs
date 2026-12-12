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
    let engrenagens = buscar(registros, "ENG-7").unwrap();
    let rotores = buscar(registros, "ROT-9").unwrap();
    (engrenagens, rotores)
}
