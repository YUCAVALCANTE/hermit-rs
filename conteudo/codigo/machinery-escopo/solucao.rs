fn ajustar() -> u32 {
    let ajuste = 5; // fora do bloco: vale até o fim da função
    {
        println!("ajuste preparado: {ajuste}");
    }
    ajuste * 3
}
