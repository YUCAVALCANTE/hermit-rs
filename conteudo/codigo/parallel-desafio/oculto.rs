
fn main() {
    assert_eq!(somar_em_paralelo(vec![vec![1, 2, 3], vec![10, 20], vec![100]]), 136, "HERMIT_FALHA:soma");
    assert_eq!(somar_em_paralelo(vec![vec![5; 4]; 6]), 120, "HERMIT_FALHA:muitas");
    assert_eq!(somar_em_paralelo(Vec::new()), 0, "HERMIT_FALHA:vazio");
    println!("__TOKEN__");
}
