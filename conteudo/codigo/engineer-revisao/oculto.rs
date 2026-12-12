
fn main() {
    let registros = vec![
        Registro { codigo: String::from("ENG-7"), quantidade: 3 },
        Registro { codigo: String::from("BAT-1"), quantidade: 9 },
    ];
    assert_eq!(relatorio(&registros), (3, 0), "HERMIT_FALHA:faltante");
    let completos = vec![
        Registro { codigo: String::from("ENG-7"), quantidade: 1 },
        Registro { codigo: String::from("ROT-9"), quantidade: 4 },
    ];
    assert_eq!(relatorio(&completos), (1, 4), "HERMIT_FALHA:completo");
    println!("__TOKEN__");
}
