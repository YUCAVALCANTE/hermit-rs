
fn main() {
    let (primeiro, inventario) = registrar();
    assert_eq!(primeiro, 3, "HERMIT_FALHA:primeiro");
    assert_eq!(inventario, vec![3, 8, 2, 5], "HERMIT_FALHA:inventario");
    println!("__TOKEN__");
}
