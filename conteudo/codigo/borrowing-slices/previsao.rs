fn primeiros(itens: &[u32]) -> &[u32] {
    &itens[0..3]
}

fn main() {
    let lotes = [3, 8, 2, 5];
    println!("{:?}", primeiros(&lotes));
}
