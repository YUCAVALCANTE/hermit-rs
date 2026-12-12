fn registrar() -> (u32, Vec<u32>) {
    let mut inventario = vec![3, 8, 2];
    let primeiro = &inventario[0];
    inventario.push(5);
    (*primeiro, inventario)
}
