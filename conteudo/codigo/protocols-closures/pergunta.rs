fn main() {
    let pecas = vec![3, 8, 2, 5];
    let n = pecas.iter().map(|x| x * 2).filter(|x| *x > 5).count();
    println!("{n}");
}
