
fn main() {
    let c = estoque::contar(&["parafuso", "porca", "parafuso", "arruela", "parafuso"]);
    assert_eq!(c.get("parafuso"), Some(&3), "HERMIT_FALHA:contagem");
    assert_eq!(c.get("porca"), Some(&1), "HERMIT_FALHA:contagem");
    assert_eq!(c.len(), 3, "HERMIT_FALHA:pecas");
    assert!(estoque::contar(&[]).is_empty(), "HERMIT_FALHA:vazio");
    println!("__TOKEN__");
}
