// Projeto integrador: a central de alertas da Nacre.

enum Alerta {
    Temperatura(i32),
    Vazamento(String),
    Normal,
}

impl Alerta {
    // Parte 1: gravidade de 0 a 3.
    fn gravidade(&self) -> u8 {
        match self {
            Alerta::Temperatura(t) if *t > 90 => 3, // guarda: só combina se a condição valer
            Alerta::Temperatura(t) if *t >= 70 => 2,
            Alerta::Temperatura(_) => 1,
            Alerta::Vazamento(_) => 3,
            Alerta::Normal => 0,
        }
    }
}

// Parte 2: os sensores mandam texto. Transforme cada linha num Alerta.
// "OK" vira Normal. "T:95" vira Temperatura(95). "V:cano 3" vira Vazamento("cano 3").
// Qualquer outra coisa (inclusive "T:quente"): Err(com a linha original).
fn ler(linha: &str) -> Result<Alerta, String> {
    todo!()
}
