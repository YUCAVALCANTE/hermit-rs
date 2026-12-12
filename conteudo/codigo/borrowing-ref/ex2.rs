fn acrescentar(texto: &mut String) {
    texto.push_str(" revisado");
}

fn main() {
    let mut registro = String::from("ENG-7");
    acrescentar(&mut registro);
    println!("{registro}");
}
