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
        let situacao = match self.estado { // o match cobre todas as variantes
            Estado::Ligada => String::from("ligada"),
            Estado::Desligada => String::from("desligada"),
            Estado::Falha(codigo) => format!("falha {codigo}"),
        };
        format!("{}: {}", self.nome, situacao)
    }
}
