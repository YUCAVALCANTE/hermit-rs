fn main() {
    let total = 4;
    {
        let total = total * 10;
        println!("dentro: {total}");
    }
    println!("fora: {total}");
}
