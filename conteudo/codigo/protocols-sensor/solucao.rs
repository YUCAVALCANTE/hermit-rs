trait Sensor {
    fn ler(&self) -> f64;
}

struct Termometro {
    celsius: f64,
}

struct Barometro {
    pressao: f64,
}

impl Sensor for Termometro {
    fn ler(&self) -> f64 {
        self.celsius
    }
}

// o barômetro passa a cumprir o mesmo protocolo
impl Sensor for Barometro {
    fn ler(&self) -> f64 {
        self.pressao
    }
}

fn ler_valor<S: Sensor>(sensor: &S) -> f64 {
    sensor.ler()
}

fn painel() -> f64 {
    let t = Termometro { celsius: 20.0 };
    let b = Barometro { pressao: 30.0 };
    (ler_valor(&t) + ler_valor(&b)) / 2.0
}
