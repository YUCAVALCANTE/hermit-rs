fn main() {
    assert_eq!(Alerta::Temperatura(95).gravidade(), 3, "HERMIT_FALHA:quente");
    assert_eq!(Alerta::Temperatura(90).gravidade(), 2, "HERMIT_FALHA:limite");
    assert_eq!(Alerta::Temperatura(70).gravidade(), 2, "HERMIT_FALHA:morno");
    assert_eq!(Alerta::Temperatura(40).gravidade(), 1, "HERMIT_FALHA:frio");
    assert_eq!(Alerta::Vazamento(String::from("cano 3")).gravidade(), 3, "HERMIT_FALHA:vazamento");
    assert_eq!(Alerta::Normal.gravidade(), 0, "HERMIT_FALHA:normal");
    println!("__TOKEN__");
}
