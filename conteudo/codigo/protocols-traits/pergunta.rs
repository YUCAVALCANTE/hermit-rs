fn main() {
    let leituras = [4, 7, 10];
    let total: u32 = leituras.iter().map(|x| x + 1).sum();
    println!("{total}");
}
