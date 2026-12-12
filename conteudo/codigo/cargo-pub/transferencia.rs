mod oficina {
    pub struct Gerador {
        pub nome: String,
        carga: u32,
    }

    impl Gerador {
        pub fn novo(nome: &str) -> Gerador {
            Gerador { nome: nome.to_string(), carga: 0 }
        }
    }
}

fn main() {
    let g = oficina::Gerador::novo("G1");
    println!("{} {}", g.nome, g.carga);
}
