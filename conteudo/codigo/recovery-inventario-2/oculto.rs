fn main() {
    let mut pecas = vec![
        Peca { nome: String::from("parafuso"), qtd: 120 },
        Peca { nome: String::from("porca"), qtd: 80 },
        Peca { nome: String::from("válvula"), qtd: 3 },
    ];
    assert_eq!(quantidade(&pecas, "porca"), Some(80), "HERMIT_FALHA:achar");
    assert_eq!(quantidade(&pecas, "válvula"), Some(3), "HERMIT_FALHA:achar");
    assert_eq!(quantidade(&pecas, "arruela"), None, "HERMIT_FALHA:ausente");
    assert_eq!(total(&pecas), 203, "HERMIT_FALHA:soma");
    pecas.clear();
    assert_eq!(quantidade(&pecas, "porca"), None, "HERMIT_FALHA:ausente");
    println!("__TOKEN__");
}
