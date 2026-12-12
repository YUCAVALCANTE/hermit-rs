fn main() {
    let mut pecas = vec![
        Peca { nome: String::from("parafuso"), qtd: 120 },
        Peca { nome: String::from("porca"), qtd: 80 },
        Peca { nome: String::from("válvula"), qtd: 3 },
    ];
    assert_eq!(retirar(&mut pecas, "porca", 30), Ok(50), "HERMIT_FALHA:retirar");
    assert_eq!(quantidade(&pecas, "porca"), Some(50), "HERMIT_FALHA:descontar");
    assert_eq!(retirar(&mut pecas, "válvula", 5), Err(String::from("estoque insuficiente")), "HERMIT_FALHA:insuficiente");
    assert_eq!(quantidade(&pecas, "válvula"), Some(3), "HERMIT_FALHA:intacta");
    assert_eq!(retirar(&mut pecas, "arruela", 1), Err(String::from("não encontrada")), "HERMIT_FALHA:ausente");
    assert_eq!(retirar(&mut pecas, "válvula", 3), Ok(0), "HERMIT_FALHA:retirar");
    assert_eq!(total(&pecas), 170, "HERMIT_FALHA:soma");
    println!("__TOKEN__");
}
