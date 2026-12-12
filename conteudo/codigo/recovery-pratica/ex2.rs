fn main() {
    let sinal: Option<i32> = Some(88);
    if let Some(v) = sinal {
        println!("sinal recebido: {v}");
    } else {
        println!("sem sinal");
    }
}
