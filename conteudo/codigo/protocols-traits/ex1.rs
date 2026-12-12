trait Sensor {
    fn ler(&self) -> f64;
}

struct Termometro {
    celsius: f64,
}

impl Sensor for Termometro {
    fn ler(&self) -> f64 {
        self.celsius
    }
}

fn main() {
    let t = Termometro { celsius: 21.5 };
    println!("Leitura: {}", t.ler());
}
