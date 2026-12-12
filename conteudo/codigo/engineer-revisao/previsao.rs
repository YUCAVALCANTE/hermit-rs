fn buscar(codigos: &[&str], codigo: &str) -> Option<u32> {
    if codigos.contains(&codigo) { Some(1) } else { None }
}

fn main() {
    let codigos = ["ENG-7", "BAT-1"];
    println!("ENG-7: {}", buscar(&codigos, "ENG-7").unwrap());
    println!("ROT-9: {}", buscar(&codigos, "ROT-9").unwrap());
}
