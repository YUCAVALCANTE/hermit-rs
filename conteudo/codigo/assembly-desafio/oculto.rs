
fn main() {
    let a = Maquina { nome: String::from("Prensa"), estado: Estado::Ligada };
    let b = Maquina { nome: String::from("Esteira"), estado: Estado::Desligada };
    let c = Maquina { nome: String::from("Forno"), estado: Estado::Falha(7) };
    assert_eq!(a.resumo(), "Prensa: ligada", "HERMIT_FALHA:ligada");
    assert_eq!(b.resumo(), "Esteira: desligada", "HERMIT_FALHA:desligada");
    assert_eq!(c.resumo(), "Forno: falha 7", "HERMIT_FALHA:falha");
    println!("__TOKEN__");
}
