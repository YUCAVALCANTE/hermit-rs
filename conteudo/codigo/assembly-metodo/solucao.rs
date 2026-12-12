struct Inventario {
    itens: Vec<u32>,
}

impl Inventario {
    fn adicionar(&mut self, quantidade: u32) { // &mut self: o método altera o inventário
        self.itens.push(quantidade);
    }

    fn total(&self) -> u32 { // &self basta: só lê
        self.itens.iter().sum()
    }
}
