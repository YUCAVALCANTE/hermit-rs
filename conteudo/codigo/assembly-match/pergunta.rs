enum Porta {
    Aberta,
    Fechada,
    Travada,
}

fn main() {
    let p = Porta::Travada;
    match p {
        Porta::Aberta => println!("pode passar"),
        Porta::Fechada => println!("abra primeiro"),
    }
}
