use std::collections::HashMap; // traz o tipo da biblioteca padrão para este escopo

fn catalogo() -> usize {
    let mut pecas = HashMap::new();
    pecas.insert("ENG-7", 3);
    pecas.insert("ROT-2", 5);
    pecas.len()
}
