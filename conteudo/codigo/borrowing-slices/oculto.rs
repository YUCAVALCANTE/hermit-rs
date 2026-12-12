
fn main() {
    let lotes = [3, 8, 2, 5];
    assert_eq!(primeiros(&lotes), &[3, 8], "HERMIT_FALHA:fatia");
    assert_eq!(lotes.len(), 4, "HERMIT_FALHA:original");
    println!("__TOKEN__");
}
