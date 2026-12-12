fn main() {
    let leitura: Option<u32> = None;
    let valor = leitura.unwrap_or(0);
    println!("{valor}");
}
