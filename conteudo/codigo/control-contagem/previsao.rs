fn somar_lotes() -> u32 {
    let mut total = 0;
    for lote in 1..5 {
        total = total + lote;
    }
    total
}

fn main() {
    println!("Soma dos lotes: {}", somar_lotes());
}
