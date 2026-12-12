
fn main() {
    assert_eq!(alarmes([70, 85, 90, 60, 81]), 3, "HERMIT_FALHA:contagem");
    assert_eq!(alarmes([10, 20, 30, 40, 80]), 0, "HERMIT_FALHA:limite");
    println!("__TOKEN__");
}
