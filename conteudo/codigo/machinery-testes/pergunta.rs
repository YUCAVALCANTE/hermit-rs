fn triplo(valor: u32) -> u32 {
    valor * 3
}

fn main() {
    assert_eq!(triplo(3), 9);
    assert_eq!(triplo(4), 13);
    println!("ok");
}
