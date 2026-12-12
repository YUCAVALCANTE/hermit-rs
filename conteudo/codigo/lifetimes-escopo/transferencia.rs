fn main() {
    let leitura: &str;
    let registro = String::from("ENG-7");
    {
        leitura = &registro;
    }
    println!("{leitura}");
}
