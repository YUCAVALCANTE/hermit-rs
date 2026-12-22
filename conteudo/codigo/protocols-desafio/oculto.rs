
fn main() {
    let termos = [Termometro { graus: 20 }, Termometro { graus: 35 }];
    let manos = [Manometro { bar: 2 }, Manometro { bar: 5 }, Manometro { bar: 1 }];
    assert_eq!(total(&termos), 55, "HERMIT_FALHA:total");
    assert_eq!(total(&manos), 80, "HERMIT_FALHA:generico");
    assert_eq!(acima(&[40, 60, 50, 70], 50), vec![60, 70], "HERMIT_FALHA:filtro");
    assert!(acima(&[1, 2], 9).is_empty(), "HERMIT_FALHA:filtro");
    println!("__TOKEN__");
}
