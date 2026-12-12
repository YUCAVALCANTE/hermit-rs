
fn main() {
    let (quantidade, total, inventario) = inspecao();
    assert_eq!(quantidade, 3, "HERMIT_FALHA:contagem");
    assert_eq!(total, 13, "HERMIT_FALHA:soma");
    assert_eq!(inventario, vec![3, 8, 2, 5], "HERMIT_FALHA:reposicao");
    println!("__TOKEN__");
}
