fn dobro(texto: &str) -> Result<u32, std::num::ParseIntError> {
    let n = texto.parse::<u32>()?;
    Ok(n * 2)
}

fn main() {
    println!("{:?}", dobro("21"));
    println!("{}", dobro("x").is_err());
}
