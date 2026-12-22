trait Medidor {
    fn medir(&self) -> u32;
}

struct Termometro { graus: u32 }
struct Manometro { bar: u32 }

impl Medidor for Termometro {
    fn medir(&self) -> u32 { self.graus }
}
impl Medidor for Manometro {
    fn medir(&self) -> u32 { self.bar * 10 }
}

fn total<T: Medidor>(medidores: &[T]) -> u32 {
    medidores.iter().map(|m| m.medir()).sum() // vale para qualquer tipo que saiba medir
}

fn acima(valores: &[u32], limite: u32) -> Vec<u32> {
    valores.iter().copied().filter(|v| *v > limite).collect() // a closure lê o limite de fora
}
