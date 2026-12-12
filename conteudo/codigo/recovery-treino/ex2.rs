fn dobrar(texto: &str) -> Result<i32, std::num::ParseIntError> {
    let n = texto.parse::<i32>()__0__;
    __1__
}

fn main() {
    println!("{:?}", dobrar("21"));
    println!("{:?}", dobrar("x"));
}
