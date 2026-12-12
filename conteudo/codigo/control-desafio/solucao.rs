fn alarmes(temperaturas: [i32; 5]) -> u32 {
    let mut quantidade = 0;
    for t in temperaturas {
        if t > 80 { // 80 exatos não dispara o alarme
            quantidade = quantidade + 1;
        }
    }
    quantidade
}
