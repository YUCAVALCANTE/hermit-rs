fn etiqueta(setor: &str) -> String {
    let mut e = String::from(setor);
    e.push_str("-OK");
    e
}

fn main() {
    let t = etiqueta("B2");
    println!("{t}");
}
