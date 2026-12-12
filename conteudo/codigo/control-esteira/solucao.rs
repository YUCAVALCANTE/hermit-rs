fn velocidade(carga: u32) -> u32 {
    if carga > 50 { // carga pesada: mais devagar
        2
    } else {
        5
    }
}
