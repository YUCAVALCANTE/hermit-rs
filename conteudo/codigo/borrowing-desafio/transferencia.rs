fn calibrar(leituras: &mut Vec<u32>, ajuste: u32) {
    for leitura in leituras.iter_mut() {
        *leitura += ajuste;
    }
}

fn main() {
    let mut leituras = vec![10, 42, 7];
    let primeira = &leituras[0];
    calibrar(&mut leituras, 3);
    println!("{primeira}");
}
