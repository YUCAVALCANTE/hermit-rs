enum Sinal {
    Verde,
    Amarelo,
    Vermelho,
}

fn acao(s: Sinal) -> &'static str {
    match s {
        Sinal::Verde => "seguir",
        Sinal::Vermelho => "parar",
    }
}

fn main() {
    println!("{}", acao(Sinal::Amarelo));
}
