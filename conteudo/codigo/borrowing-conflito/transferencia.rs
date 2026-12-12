fn main() {
    let mut nivel = 10;
    let a = &mut nivel;
    let b = &mut nivel;
    *a += 1;
    *b += 1;
    println!("{nivel}");
}
