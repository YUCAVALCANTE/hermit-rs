fn main() {
    assert_eq!(ler("OK").map(|a| a.gravidade()), Ok(0), "HERMIT_FALHA:normal");
    assert_eq!(ler("T:95").map(|a| a.gravidade()), Ok(3), "HERMIT_FALHA:temperatura");
    assert!(matches!(ler("T:40"), Ok(Alerta::Temperatura(40))), "HERMIT_FALHA:temperatura");
    assert!(matches!(ler("V:cano 3"), Ok(Alerta::Vazamento(ref s)) if s == "cano 3"), "HERMIT_FALHA:vazamento");
    assert_eq!(ler("T:quente").map(|a| a.gravidade()), Err(String::from("T:quente")), "HERMIT_FALHA:invalido");
    assert_eq!(ler("X").map(|a| a.gravidade()), Err(String::from("X")), "HERMIT_FALHA:desconhecido");
    assert_eq!(Alerta::Temperatura(80).gravidade(), 2, "HERMIT_FALHA:gravidade");
    println!("__TOKEN__");
}
