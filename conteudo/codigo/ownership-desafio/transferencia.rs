fn etiquetar(caixas: Vec<String>) -> (Vec<String>, usize) {
    let n = caixas.len();
    (caixas, n)
}

fn main() {
    let caixas = vec![String::from("A1"), String::from("B2")];
    let (prontas, n) = etiquetar(caixas);
    println!("{} {}", caixas.len(), n);
    println!("{:?}", prontas);
}
