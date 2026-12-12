fn ajustar(leitura: u32) -> u32 {
    leitura + 3
}

fn main() {
    println!("{}", ajustar(ajustar(4)));
}
