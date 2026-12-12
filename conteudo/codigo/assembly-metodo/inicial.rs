struct Inventario {
    itens: Vec<u32>,
}

impl Inventario {
    fn adicionar(&self, quantidade: u32) {
        self.itens.push(quantidade);
    }

    fn total(&self) -> u32 {
        self.itens.iter().sum()
    }
}
