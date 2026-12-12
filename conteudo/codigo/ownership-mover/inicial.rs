struct Peca {
    codigo: String,
}

fn instalar(peca: Peca) -> String {
    format!("instalada: {}", peca.codigo)
}

fn reparo() -> (String, String) {
    let engrenagem = Peca { codigo: String::from("ENG-7") };
    let relatorio = instalar(engrenagem);
    let registro = format!("registro: {}", engrenagem.codigo);
    (relatorio, registro)
}
