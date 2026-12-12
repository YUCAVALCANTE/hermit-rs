fn somar_lotes() -> u32 {
    let mut total = 0;
    for lote in 1..=5 { // ..= inclui o 5
        total = total + lote;
    }
    total
}
