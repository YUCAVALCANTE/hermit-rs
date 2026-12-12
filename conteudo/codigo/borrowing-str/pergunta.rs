fn tamanho(t: &str) -> usize {
    t.len()
}

fn main() {
    let rotulo = String::from("CAIXA");
    let n = tamanho(&rotulo);
    println!("{rotulo} tem {n} letras");
}
