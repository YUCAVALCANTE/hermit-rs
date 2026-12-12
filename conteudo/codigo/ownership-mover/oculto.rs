
fn main() {
    let (relatorio, registro) = reparo();
    assert_eq!(relatorio, "instalada: ENG-7", "HERMIT_FALHA:relatorio");
    assert_eq!(registro, "registro: ENG-7", "HERMIT_FALHA:registro");
    println!("__TOKEN__");
}
