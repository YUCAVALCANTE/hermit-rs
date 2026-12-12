fn main() {
    let codigo = 2;
    let nome = match codigo {
        1 => "bomba",
        2 => "válvula",
        _ => "desconhecido",
    };
    println!("peça: {nome}");
}
