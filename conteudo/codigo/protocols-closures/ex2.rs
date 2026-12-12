fn main() {
    let leituras = vec![12, 55, 70, 31];
    let total: i32 = leituras.iter().sum();
    let quantas = leituras.iter().count();
    println!("{quantas} leituras, total {total}");
}
