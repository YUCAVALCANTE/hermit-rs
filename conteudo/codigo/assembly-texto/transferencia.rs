fn main() {
    let mut nome = String::from("Setor");
    nome.push_str(" B");
    let completo = format!("{nome}, módulo {}", 7);
    println!("{completo}");
}
