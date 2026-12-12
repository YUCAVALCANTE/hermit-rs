use std::collections::HashMap;

fn main() {
    let mut estoque = HashMap::new();
    estoque.insert("parafuso", 120);
    estoque.insert("porca", 80);
    estoque.insert("parafuso", 150);
    println!("{} itens, parafusos: {}", estoque.len(), estoque["parafuso"]);
}
