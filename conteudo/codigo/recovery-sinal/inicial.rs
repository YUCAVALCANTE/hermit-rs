fn status(leitura: Result<Option<u32>, String>) -> String {
    let valor = leitura.unwrap().unwrap();
    format!("valor: {valor}")
}
