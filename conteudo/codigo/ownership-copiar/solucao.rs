#[derive(Clone, Copy)] // Leitura agora é copiada, como um número
struct Leitura {
    tensao: u32,
    corrente: u32,
}

fn potencia(leitura: Leitura) -> u32 {
    leitura.tensao * leitura.corrente
}

fn calibrar() -> (u32, u32) {
    let carga: u32 = 40;
    let reserva = carga;
    let sensor = Leitura { tensao: 12, corrente: 3 };
    let primeira = potencia(sensor);
    let segunda = potencia(sensor);
    (carga + reserva, primeira + segunda)
}
