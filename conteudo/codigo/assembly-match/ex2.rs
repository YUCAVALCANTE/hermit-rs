enum Leitura {
    Temperatura(i32),
    Pressao(i32),
    Desligado,
}

fn mostrar(l: Leitura) {
    match l {
        Leitura::Temperatura(g) => println!("temperatura: {g} graus"),
        Leitura::Pressao(p) => println!("pressão: {p} bar"),
        Leitura::Desligado => println!("sensor desligado"),
    }
}

fn main() {
    mostrar(Leitura::Temperatura(31));
    mostrar(Leitura::Pressao(2));
    mostrar(Leitura::Desligado);
}
