fn rotulo(texto: &String) -> &String {
    texto
}

fn main() {
    let r = String::from("ENG-7");
    println!("{}", rotulo(&r));
}
