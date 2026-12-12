
fn main() {
    let (original, copia) = duplicar();
    assert_eq!(original, "LOTE-3", "HERMIT_FALHA:original");
    assert_eq!(copia, "LOTE-3", "HERMIT_FALHA:copia");
    println!("__TOKEN__");
}
