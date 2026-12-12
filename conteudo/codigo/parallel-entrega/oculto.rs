
fn main() {
    let recebidas = entregas();
    assert_eq!(recebidas, vec![String::from("setor A"), String::from("setor B")], "HERMIT_FALHA:entregas");
    println!("__TOKEN__");
}
