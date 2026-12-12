fn primeiro_codigo<'a>(a: &'a str, _b: &'a str) -> &'a str {
    a
}

fn main() {
    let x = String::from("ENG-7");
    let y = String::from("ROT-2");
    println!("{}", primeiro_codigo(&x, &y));
}
