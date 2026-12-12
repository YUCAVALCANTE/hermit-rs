
fn main() {
    assert_eq!(luzes(Estado::Desligado), 0, "HERMIT_FALHA:desligado");
    assert_eq!(luzes(Estado::Ligado), 1, "HERMIT_FALHA:ligado");
    assert_eq!(luzes(Estado::Falha), 2, "HERMIT_FALHA:falha");
    println!("__TOKEN__");
}
