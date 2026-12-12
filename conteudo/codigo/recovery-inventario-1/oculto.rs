fn main() {
    let mut pecas = vec![
        Peca { nome: String::from("parafuso"), qtd: 120 },
        Peca { nome: String::from("porca"), qtd: 80 },
        Peca { nome: String::from("válvula"), qtd: 3 },
    ];
    assert_eq!(total(&pecas), 203, "HERMIT_FALHA:soma");
    assert_eq!(total(&[]), 0, "HERMIT_FALHA:vazio");
    pecas.push(Peca { nome: String::from("arruela"), qtd: 7 });
    assert_eq!(total(&pecas), 210, "HERMIT_FALHA:soma");
    println!("__TOKEN__");
}
