
fn main() {
    let caixas = vec![String::from("A1"), String::from("B2"), String::from("C3")];
    let (prontas, n) = etiquetar(caixas);
    assert_eq!(prontas, vec!["A1-OK", "B2-OK", "C3-OK"], "HERMIT_FALHA:etiquetas");
    assert_eq!(n, 3, "HERMIT_FALHA:quantidade");
    let (vazio, zero) = etiquetar(Vec::new());
    assert!(vazio.is_empty() && zero == 0, "HERMIT_FALHA:vazio");
    println!("__TOKEN__");
}
