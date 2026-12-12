fn main() {
    let mut nivel = 10;
    let a = &nivel;
    let b = &mut nivel;
    *b = 20;
    println!("{a}");
}
