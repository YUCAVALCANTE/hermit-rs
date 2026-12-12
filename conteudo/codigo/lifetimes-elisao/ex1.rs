fn prefixo(codigo: &str) -> &str {
    &codigo[0..3]
}

fn main() {
    let c = String::from("ENG-7");
    let p = prefixo(&c);
    println!("prefixo {p}");
}
