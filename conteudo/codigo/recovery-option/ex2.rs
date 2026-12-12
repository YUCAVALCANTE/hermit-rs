fn ler_numero(texto: &str) -> Result<u32, String> {
    match texto.parse::<u32>() {
        Ok(n) => Ok(n),
        Err(_) => Err(format!("'{texto}' não é número")),
    }
}

fn main() {
    println!("{:?}", ler_numero("42"));
    println!("{:?}", ler_numero("abc"));
}
