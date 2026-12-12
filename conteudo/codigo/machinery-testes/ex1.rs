fn dobro(valor: u32) -> u32 {
    valor * 2
}

fn main() {
    assert_eq!(dobro(2), 4);
    assert_eq!(dobro(10), 20);
    println!("Todos os testes passaram.");
}
