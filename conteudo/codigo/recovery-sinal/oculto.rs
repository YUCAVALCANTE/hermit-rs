
fn main() {
    assert_eq!(status(Ok(Some(7))), "valor: 7", "HERMIT_FALHA:valor");
    assert_eq!(status(Ok(None)), "sem leitura", "HERMIT_FALHA:ausente");
    assert_eq!(status(Err(String::from("cabo solto"))), "falha: cabo solto", "HERMIT_FALHA:erro");
    println!("__TOKEN__");
}
