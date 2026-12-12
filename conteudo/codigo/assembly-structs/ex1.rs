struct Modulo {
    nome: String,
    carga: u32,
}

impl Modulo {
    fn descrever(&self) -> String {
        format!("{} com carga {}", self.nome, self.carga)
    }
}

fn main() {
    let m = Modulo { nome: String::from("Gerador"), carga: 60 };
    println!("{}", m.descrever());
}
