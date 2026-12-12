fn main() {
    let leitura: Result<u32, String> = Err(String::from("sensor mudo"));
    let texto = match leitura {
        Ok(v) => format!("ok {v}"),
        Err(e) => format!("erro: {e}"),
    };
    println!("{texto}");
}
