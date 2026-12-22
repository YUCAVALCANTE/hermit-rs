enum Estado {
    Ligada,
    Desligada,
    Falha(u32),
}

struct Maquina {
    nome: String,
    estado: Estado,
}

impl Maquina {
    fn resumo(&self) -> String {
        // "Prensa: ligada", "Prensa: desligada" ou "Prensa: falha 7"
        String::new()
    }
}
