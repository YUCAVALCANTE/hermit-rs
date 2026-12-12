mod oficina {
    pub fn saudacao() -> &'static str {
        "Oficina pronta"
    }

    fn segredo() -> u32 {
        42
    }

    pub fn resposta() -> u32 {
        segredo()
    }
}

fn main() {
    println!("{} ({})", oficina::saudacao(), oficina::resposta());
}
