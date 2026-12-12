fn main() {
    let mut caixas: Vec<u32> = Vec::new();
    caixas.push(3);
    caixas.push(8);
    let mut etiqueta = String::from("Setor");
    etiqueta.push_str(" B");
    println!("{etiqueta}: {:?}", caixas);
}
