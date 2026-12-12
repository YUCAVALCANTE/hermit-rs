fn main() {
    let leituras: Vec<u32> = Vec::new();
    let maior = leituras.iter().max();
    match maior {
        Some(v) => println!("maior: {v}"),
        None => println!("sem leituras"),
    }
}
