enum Estado {
    Desligado,
    Ligado,
}

fn painel(estado: Estado) -> &'static str {
    match estado {
        Estado::Desligado => "luz apagada",
        Estado::Ligado => "luz acesa",
    }
}

fn main() {
    println!("{}", painel(Estado::Ligado));
}
