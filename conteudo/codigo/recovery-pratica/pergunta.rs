fn buscar(codigo: i32) -> Option<i32> {
    if codigo == 7 { Some(120) } else { None }
}

fn main() {
    let carga = buscar(3).unwrap();
    println!("carga {carga}");
}
