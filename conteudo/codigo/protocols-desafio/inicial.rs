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
    // Some o que cada medidor mede.
    0
}

fn acima(valores: &[u32], limite: u32) -> Vec<u32> {
    // Devolva só os valores maiores que o limite, na mesma ordem.
    Vec::new()
}
