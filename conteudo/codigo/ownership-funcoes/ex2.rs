fn polir(peca: String) -> String {
    let mut p = peca;
    p.push_str(" (polida)");
    p
}

fn main() {
    let engrenagem = String::from("engrenagem A");
    let engrenagem = polir(engrenagem);
    println!("{engrenagem}");
}
