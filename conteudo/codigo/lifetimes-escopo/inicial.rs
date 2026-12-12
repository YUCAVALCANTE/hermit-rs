fn consulta() -> String {
    let leitura: &str;
    {
        let registro = String::from("ENG-7");
        leitura = &registro;
    }
    leitura.to_string()
}
