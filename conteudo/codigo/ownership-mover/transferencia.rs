fn registrar(lote: u32) -> u32 {
    lote
}

fn main() {
    let lote: u32 = 7;
    let copia = registrar(lote);
    println!("{lote} {copia}");
}
