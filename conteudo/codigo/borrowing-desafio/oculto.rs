
fn main() {
    let mut leituras = vec![10, 42, 7];
    calibrar(&mut leituras, 3);
    assert_eq!(leituras, vec![13, 45, 10], "HERMIT_FALHA:calibrar");
    assert_eq!(maior(&leituras), 45, "HERMIT_FALHA:maior");
    assert_eq!(maior(&[]), 0, "HERMIT_FALHA:vazio");
    assert_eq!(leituras.len(), 3, "HERMIT_FALHA:calibrar");
    println!("__TOKEN__");
}
