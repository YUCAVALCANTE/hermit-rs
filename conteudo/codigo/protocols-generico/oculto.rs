
fn main() {
    assert_eq!(maior(3, 9), 9, "HERMIT_FALHA:inteiros");
    assert_eq!(maior(2.5, 1.0), 2.5, "HERMIT_FALHA:decimais");
    assert_eq!(maior("ENG", "ROT"), "ROT", "HERMIT_FALHA:texto");
    println!("__TOKEN__");
}
