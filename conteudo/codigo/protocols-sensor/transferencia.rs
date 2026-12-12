trait Sensor {
    fn ler(&self) -> f64;
    fn descrever(&self) -> String {
        format!("leitura: {}", self.ler())
    }
}

struct Higrometro {
    umidade: f64,
}

impl Sensor for Higrometro {
    fn ler(&self) -> f64 {
        self.umidade
    }
}

fn main() {
    let h = Higrometro { umidade: 0.4 };
    println!("{}", h.descrever());
}
