fn buscar(codigo: &str) -> Option<u32> {
    if codigo == "ENG-7" { Some(3) } else { None }
}

fn main() {
    match buscar("ENG-7") {
        Some(qtd) => println!("Encontrado: {qtd}"),
        None => println!("Peça não existe"),
    }
    println!("{:?}", buscar("XYZ"));
}
