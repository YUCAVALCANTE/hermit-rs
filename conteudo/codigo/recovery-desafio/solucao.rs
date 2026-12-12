fn dividir(carga: u32, setores: u32) -> Option<u32> {
    if setores == 0 {
        None // dividir por zero não tem resposta: ausência explícita
    } else {
        Some(carga / setores)
    }
}
