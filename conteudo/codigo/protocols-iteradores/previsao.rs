fn soma_alta(leituras: &[u32]) -> u32 {
    leituras.iter().filter(|&&x| x < 50).sum()
}

fn main() {
    println!("{}", soma_alta(&[12, 55, 70, 30]));
}
