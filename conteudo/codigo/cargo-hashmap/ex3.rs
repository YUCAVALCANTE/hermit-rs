use std::collections::HashMap;

fn main() {
    let pedidos = ["porca", "parafuso", "porca", "porca"];
    let mut contagem = HashMap::new();
    for p in pedidos {
        *contagem.entry(p).or_insert(0) += 1;
    }
    println!("porcas: {}, parafusos: {}", contagem["porca"], contagem["parafuso"]);
}
