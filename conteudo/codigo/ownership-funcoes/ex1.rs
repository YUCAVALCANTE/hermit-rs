fn instalar(peca: String) {
    println!("instalada: {peca}");
}

fn main() {
    let engrenagem = String::from("engrenagem A");
    instalar(engrenagem);
    println!("a função cuidou da peça");
}
