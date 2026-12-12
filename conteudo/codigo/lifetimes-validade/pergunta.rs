fn main() {
    let leitura: &String;
    {
        let registro = String::from("ENG-7");
        leitura = &registro;
    }
    println!("{leitura}");
}
