enum Estado {
    Desligado,
    Ligado,
    Falha,
}

fn luzes(estado: Estado) -> u32 {
    match estado {
        Estado::Ligado => 1,
        _ => 0,
    }
}

fn main() {
    println!("{}", luzes(Estado::Falha));
}
