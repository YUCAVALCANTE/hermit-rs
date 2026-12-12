fn main() {
    let leituras = [12, 55, 70, 30];
    let altas: Vec<u32> = leituras.iter().filter(|&&x| x > 50).copied().collect();
    let dobradas: Vec<u32> = leituras.iter().map(|x| x * 2).collect();
    println!("{:?} {:?}", altas, dobradas);
}
