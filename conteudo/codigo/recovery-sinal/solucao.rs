fn status(leitura: Result<Option<u32>, String>) -> String {
    // separar o que pode faltar (Option) do que pode falhar (Result)
    match leitura {
        Ok(Some(valor)) => format!("valor: {valor}"),
        Ok(None) => String::from("sem leitura"),
        Err(motivo) => format!("falha: {motivo}"),
    }
}
