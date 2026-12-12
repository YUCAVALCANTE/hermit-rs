fn duplicar() -> (String, String) {
    let original = String::from("LOTE-3");
    let copia = original.clone(); // uma segunda String, independente
    (original, copia)
}
