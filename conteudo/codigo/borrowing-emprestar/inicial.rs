fn contar(itens: Vec<u32>) -> usize {
    itens.len()
}

fn somar(itens: Vec<u32>) -> u32 {
    itens.iter().sum()
}

fn repor(itens: &mut Vec<u32>) {
    itens.push(5);
}

fn inspecao() -> (usize, u32, Vec<u32>) {
    let mut inventario = vec![3, 8, 2];
    let quantidade = contar(inventario);
    let total = somar(inventario);
    repor(&mut inventario);
    (quantidade, total, inventario)
}
