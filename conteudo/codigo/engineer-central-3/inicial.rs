// Projeto integrador: a central de alertas da Nacre.

enum Alerta {
    Temperatura(i32),
    Vazamento(String),
    Normal,
}

impl Alerta {
    // Parte 1: gravidade de 0 a 3.
    fn gravidade(&self) -> u8 {
        match self {
            Alerta::Temperatura(t) if *t > 90 => 3, // guarda: só combina se a condição valer
            Alerta::Temperatura(t) if *t >= 70 => 2,
            Alerta::Temperatura(_) => 1,
            Alerta::Vazamento(_) => 3,
            Alerta::Normal => 0,
        }
    }
}

// Parte 2: texto do sensor para Alerta.
fn ler(linha: &str) -> Result<Alerta, String> {
    if linha == "OK" {
        return Ok(Alerta::Normal);
    }
    if let Some(resto) = linha.strip_prefix("T:") {
        return match resto.parse::<i32>() {
            Ok(t) => Ok(Alerta::Temperatura(t)),
            Err(_) => Err(String::from(linha)), // número ilegível: devolve a linha para alguém olhar
        };
    }
    if let Some(resto) = linha.strip_prefix("V:") {
        return Ok(Alerta::Vazamento(String::from(resto)));
    }
    Err(String::from(linha))
}

// Parte 3: o painel recebe todas as linhas do turno e monta um resumo.
struct Resumo {
    criticos: u32,          // quantos alertas de gravidade 3
    maior_temp: Option<i32>, // a maior temperatura lida, ou None se não houve nenhuma
    erros: Vec<String>,     // as linhas que não deu para ler, na ordem em que chegaram
}

fn resumir(linhas: &[&str]) -> Resumo {
    todo!()
}
