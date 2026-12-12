#[derive(Debug, PartialEq)]
enum Falha {
    SemEnergia,
    Sobrecarga,
}

struct Bateria {
    carga: u32,
    capacidade: u32,
}

impl Bateria {
    /// Soma `quantidade` à carga.
    /// Se passar da capacidade, devolve Err(Falha::Sobrecarga) e não muda nada.
    fn carregar(&mut self, quantidade: u32) -> Result<(), Falha> {
        if self.carga + quantidade > self.capacidade {
            return Err(Falha::Sobrecarga); // verifica antes de mudar o estado
        }
        self.carga += quantidade;
        Ok(())
    }

    /// Tira `quantidade` da carga e devolve quanto sobrou.
    /// Se não houver carga suficiente, devolve Err(Falha::SemEnergia) e não muda nada.
    fn usar(&mut self, quantidade: u32) -> Result<u32, Falha> {
        if self.carga < quantidade {
            return Err(Falha::SemEnergia);
        }
        self.carga -= quantidade;
        Ok(self.carga)
    }
}

/// Um turno da estação: carrega 30 e depois usa 50.
fn turno(bateria: &mut Bateria) -> Result<u32, Falha> {
    bateria.carregar(30)?;
    bateria.usar(50)
}
