fn main() {
    let leituras = vec![12, 55, 70, 31];
    let soma: i32 = leituras.into_iter().__0__(|x| *x > 50).__1__();
    println!("soma das altas: {soma}");
}
