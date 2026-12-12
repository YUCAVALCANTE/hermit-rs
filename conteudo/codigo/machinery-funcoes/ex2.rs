fn main() {
    let externo = 10;
    {
        let interno = 5;
        println!("Dentro do bloco: {externo} e {interno}");
    }
    println!("Fora do bloco: {externo}");
}
