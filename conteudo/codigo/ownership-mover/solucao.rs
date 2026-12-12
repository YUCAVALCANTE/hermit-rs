struct Peca {
    codigo: String,
}

fn instalar(peca: Peca) -> String {
    format!("instalada: {}", peca.codigo)
}

fn reparo() -> (String, String) {
    let engrenagem = Peca { codigo: String::from("ENG-7") };
    // o registro lê a peça enquanto ela ainda é nossa
    let registro = format!("registro: {}", engrenagem.codigo);
    // só então a posse vai para instalar
    let relatorio = instalar(engrenagem);
    (relatorio, registro)
}
