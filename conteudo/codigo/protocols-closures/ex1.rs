fn main() {
    let dobro = |x: i32| x * 2;
    let calibrar = |leitura: i32| leitura + 5;
    println!("{} e {}", dobro(21), calibrar(40));
}
