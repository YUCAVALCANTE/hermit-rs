fn main() {
    let mut original = String::from("LOTE-3");
    let copia = original.clone();
    original.push_str("-A");
    println!("{original} {copia}");
}
