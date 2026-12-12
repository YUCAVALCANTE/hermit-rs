fn consulta() -> String {
    let registro = String::from("ENG-7"); // o dado agora vive tanto quanto a consulta
    let leitura: &str = &registro;
    leitura.to_string()
}
