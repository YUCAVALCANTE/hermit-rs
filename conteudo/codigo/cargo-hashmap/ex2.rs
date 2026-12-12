use std::collections::HashMap;

fn main() {
    let mut estoque = HashMap::new();
    estoque.insert("porca", 80);
    match estoque.get("arruela") {
        Some(q) => println!("arruelas: {q}"),
        None => println!("arruela não cadastrada"),
    }
}
