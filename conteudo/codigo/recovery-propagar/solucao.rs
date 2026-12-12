fn ler_config(texto: &str) -> Result<u32, std::num::ParseIntError> {
    let valor = texto.parse::<u32>()?; // ? devolve o erro para quem chamou
    Ok(valor * 2)
}
