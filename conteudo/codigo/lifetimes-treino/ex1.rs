fn maior<__0__>(a: &'a str, b: &'a str) -> __1__ {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let r = maior("porta", "escotilha");
    println!("maior: {r}");
}
