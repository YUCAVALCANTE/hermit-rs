fn calibrar(leituras: &mut Vec<u32>, ajuste: u32) {
    for leitura in leituras.iter_mut() { // empréstimo mutável: muda sem tomar posse
        *leitura += ajuste;
    }
}

fn maior(leituras: &[u32]) -> u32 {
    let mut maior = 0;
    for &leitura in leituras { // empréstimo só de leitura
        if leitura > maior {
            maior = leitura;
        }
    }
    maior
}
