enum Estado {
    Desligado,
    Ligado,
    Falha,
}

fn luzes(estado: Estado) -> u32 {
    match estado {
        Estado::Desligado => 0,
        Estado::Ligado => 1,
    }
}
