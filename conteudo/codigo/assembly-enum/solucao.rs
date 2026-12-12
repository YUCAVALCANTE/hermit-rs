enum Estado {
    Desligado,
    Ligado,
    Falha,
}

fn luzes(estado: Estado) -> u32 {
    match estado {
        Estado::Desligado => 0,
        Estado::Ligado => 1,
        Estado::Falha => 2, // o match precisa cobrir todos os estados
    }
}
