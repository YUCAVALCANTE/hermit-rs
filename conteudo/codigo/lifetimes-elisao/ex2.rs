fn mais_curto<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() <= b.len() { a } else { b }
}

fn main() {
    let x = String::from("porta");
    let y = String::from("escotilha");
    let r = mais_curto(&x, &y);
    println!("mais curto: {r}");
}
