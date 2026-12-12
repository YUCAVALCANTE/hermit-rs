fn ler(texto: &str) -> Result<i32, std::num::ParseIntError> {
//>>
    let n = texto.trim().parse::<i32>()?;
    let calibrado = n + 5;
    println!("lido {n}, calibrado {calibrado}");
    Ok(calibrado)
//<<
}

fn main() {
    let r = ler(" 10 ");
    println!("{r:?}");
}
