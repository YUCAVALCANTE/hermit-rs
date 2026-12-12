
fn main() {
    assert_eq!(ler_config("21"), Ok(42), "HERMIT_FALHA:dobro");
    assert!(ler_config("x").is_err(), "HERMIT_FALHA:erro");
    println!("__TOKEN__");
}
