fn anunciar(msg: &str) {
    println!("[alto-falante] {msg}");
}

fn main() {
    let aviso = String::from("turno trocado");
    anunciar(&aviso);
    anunciar("porta 3 aberta");
    println!("o aviso continua aqui: {aviso}");
}
