fn velocidade(carga: u32) -> u32 {
    if carga < 50 {
        2
    } else {
        5
    }
}

fn main() {
    println!("Carga 80 -> velocidade {}", velocidade(80));
}
