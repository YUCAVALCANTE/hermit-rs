fn escolher(a: &str, b: &str) -> &str {
    if a.len() > b.len() { a } else { b }
}

fn main() {
    let r = escolher("válvula", "cano");
    println!("{r}");
}
