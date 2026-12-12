use std::collections::HashMap;

/// Conta quantas peças existem de cada código.
fn catalogo() -> HashMap<&'static str, u32> {
    let mut pecas = HashMap::new();
    pecas.insert("ENG-7", 3);
    pecas.insert("ROT-2", 5);
    pecas
}

fn main() {
    let c = catalogo();
    println!("ENG-7: {}", c["ENG-7"]);
}
