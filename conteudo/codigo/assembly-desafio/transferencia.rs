enum Estado {
    Ligada,
    Desligada,
    Falha(u32),
}

fn texto(estado: Estado) -> &'static str {
    match estado {
        Estado::Ligada => "ligada",
        Estado::Desligada => "desligada",
    }
}

fn main() {
    println!("{}", texto(Estado::Falha(7)));
}
