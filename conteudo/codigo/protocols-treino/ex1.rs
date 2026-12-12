trait Sensor {
    fn ler(&self) -> i32;
}

struct Termometro {
    graus: i32,
}

impl __0__ for Termometro {
    fn ler(&self) -> i32 {
        __1__
    }
}

fn main() {
    let t = Termometro { graus: 21 };
    println!("termômetro: {}", t.ler());
}
