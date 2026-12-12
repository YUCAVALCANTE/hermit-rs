fn etiquetar(peca: String) -> __0__ {
    let mut p = peca;
    p.push_str("-OK");
    __1__
}

fn main() {
    let peca = String::from("P7");
    let peca = etiquetar(peca);
    println!("{peca}");
}
