fn main() {
    let mut inventario = vec![3, 8, 2];
//>>
    let leitura = &inventario;
    println!("leitura {leitura:?}");
    let console = &mut inventario;
    console.push(5);
    println!("agora {inventario:?}");
//<<
}
