fn curto(t: &str) -> &str {
    &t[0..3]
}

fn main() {
//>>
    let nome = String::from("ENG-7");
    let r = curto(&nome);
    println!("prefixo {r}");
    println!("nome inteiro {nome}");
//<<
}
