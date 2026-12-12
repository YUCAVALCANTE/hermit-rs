enum Estado {
    Ligado,
    Falha(i32),
}

fn main() {
    let e = __1__;
    match e {
        Estado::Ligado => println!("luz verde"),
        __0__ => println!("luz vermelha, código {c}"),
    }
}
