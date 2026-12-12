fn revisar(peca: String) -> String {
    println!("recebida: {peca}");
    let mut p = peca;
    p.push_str(" (revisado)");
    p
}

fn main() {
//>>
    let motor = String::from("motor");
    let motor = revisar(motor);
    println!("devolvida: {motor}");
//<<
}
