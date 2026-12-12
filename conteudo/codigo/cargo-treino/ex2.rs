__0__ std::collections::HashMap;

fn main() {
    let mut catalogo = HashMap::new();
    catalogo.__1__("ENG-7", "motor");
    catalogo.insert("VAL-2", "válvula");
    println!("{} códigos", catalogo.len());
}
