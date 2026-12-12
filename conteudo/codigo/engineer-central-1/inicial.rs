// Projeto integrador: a central de alertas da Nacre.

enum Alerta {
    Temperatura(i32),
    Vazamento(String),
    Normal,
}

impl Alerta {
    // Parte 1: gravidade de 0 a 3.
    // Temperatura acima de 90: 3. De 70 a 90: 2. Abaixo de 70: 1.
    // Vazamento: sempre 3. Normal: 0.
    fn gravidade(&self) -> u8 {
        todo!()
    }
}
