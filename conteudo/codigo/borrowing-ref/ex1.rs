fn contar(texto: &String) -> usize {
    texto.len()
}

fn main() {
    let registro = String::from("ENG-7");
    let tamanho = contar(&registro);
    println!("{registro} tem {tamanho} letras");
}
