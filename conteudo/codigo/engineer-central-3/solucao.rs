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

// Parte 3: resumo do turno.
struct Resumo {
    criticos: u32,
    maior_temp: Option<i32>,
    erros: Vec<String>,
}

fn resumir(linhas: &[&str]) -> Resumo {
    let mut r = Resumo { criticos: 0, maior_temp: None, erros: Vec::new() };
    for linha in linhas {
        match ler(linha) {
            Ok(alerta) => {
                if alerta.gravidade() == 3 {
                    r.criticos += 1;
                }
                if let Alerta::Temperatura(t) = alerta {
                    r.maior_temp = Some(match r.maior_temp {
                        Some(m) if m > t => m,
                        _ => t,
                    });
                }
            }
            Err(linha_ruim) => r.erros.push(linha_ruim), // registra e segue: um sensor ruim não para o painel
        }
    }
    r
}
