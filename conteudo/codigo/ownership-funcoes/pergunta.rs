fn guardar(etiqueta: String) {
    println!("guardada: {etiqueta}");
}

fn main() {
    let etiqueta = String::from("LOTE-9");
    guardar(etiqueta);
    println!("{etiqueta}");
}
