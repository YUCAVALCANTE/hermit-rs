
fn main() {
    let mut inv = Inventario { itens: Vec::new() };
    inv.adicionar(4);
    inv.adicionar(6);
    assert_eq!(inv.total(), 10, "HERMIT_FALHA:total");
    println!("__TOKEN__");
}
