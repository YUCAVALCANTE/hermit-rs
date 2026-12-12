// 'a diz: o resultado vale enquanto a e b valerem
fn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() {
        a
    } else {
        b
    }
}
