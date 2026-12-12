fn main() {
    let leituras = [12, 55, 70, 30];
    let quantas = leituras.iter().filter(|&&x| x > 50).count();
    println!("{quantas}");
}
