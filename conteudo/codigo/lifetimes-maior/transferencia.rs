fn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let x = String::from("ENG-7");
    let resultado;
    {
        let y = String::from("ROTOR-12");
        resultado = mais_longo(&x, &y);
    }
    println!("{resultado}");
}
