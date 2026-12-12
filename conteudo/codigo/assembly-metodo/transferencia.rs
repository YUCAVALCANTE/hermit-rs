struct Contador {
    valor: u32,
}

impl Contador {
    fn incrementar(&mut self) {
        self.valor += 1;
    }
}

fn main() {
    let c = Contador { valor: 0 };
    c.incrementar();
    println!("{}", c.valor);
}
