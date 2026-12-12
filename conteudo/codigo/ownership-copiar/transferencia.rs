#[derive(Clone, Copy)]
struct Etiqueta {
    nome: String,
    lote: u32,
}

fn main() {
    let e = Etiqueta { nome: String::from("A"), lote: 1 };
    println!("{} {}", e.nome, e.lote);
}
