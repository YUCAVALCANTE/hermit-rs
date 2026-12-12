fn buscar(codigo: i32) -> Option<i32> {
    if codigo == 7 { Some(120) } else { None }
}

fn main() {
    let a = buscar(7).unwrap_or(0);
    let b = buscar(3).unwrap_or(0);
    println!("carga a {a}, carga b {b}");
}
