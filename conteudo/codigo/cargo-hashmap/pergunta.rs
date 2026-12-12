use std::collections::HashMap;

fn main() {
    let mut m = HashMap::new();
    m.insert("A", 1);
    m.insert("B", 2);
    m.insert("A", 5);
    println!("{} {}", m.len(), m["A"]);
}
