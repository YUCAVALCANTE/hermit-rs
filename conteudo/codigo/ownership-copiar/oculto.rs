
fn main() {
    let (energia, potencia_total) = calibrar();
    assert_eq!(energia, 80, "HERMIT_FALHA:energia");
    assert_eq!(potencia_total, 72, "HERMIT_FALHA:potencia");
    println!("__TOKEN__");
}
