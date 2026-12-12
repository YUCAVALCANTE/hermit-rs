use std::collections::HashMap;

fn main() {
    let pedidos = ["porca", "porca", "parafuso"];
//>>
    let mut contagem = HashMap::new();
    for p in pedidos {
        *contagem.entry(p).or_insert(0) += 1;
    }
    println!("porcas: {}", contagem["porca"]);
//<<
}
