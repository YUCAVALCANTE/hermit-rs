fn main() {
    for entrada in ["42", "4x2"] {
        match entrada.parse::<i32>() {
            Ok(n) => println!("{entrada}: número {n}"),
            Err(e) => println!("{entrada}: inválido ({e})"),
        }
    }
}
