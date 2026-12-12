fn main() {
    let leituras = vec![12, 55, 70, 31];
    let altas: Vec<i32> = leituras.into_iter().filter(|x| *x > 50).map(|x| x * 10).collect();
    println!("{altas:?}");
}
