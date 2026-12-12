fn soma_alta(leituras: &[u32]) -> u32 {
    leituras.iter().filter(|&&x| x > 50).sum() // só as leituras acima de 50 passam
}
