fn main() {
    let limite = 50;
    let altos: Vec<u32> = [40, 60, 70].iter().copied().filter(|v| *v > limite).collect();
    println!("{altos:?} {limite}");
}
