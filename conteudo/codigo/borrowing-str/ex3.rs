fn main() {
    let codigo = String::from("ENG-42");
    let setor = &codigo[0..3];
    let numero = &codigo[4..6];
    println!("setor {setor}, número {numero}");
}
