use std::thread;

fn main() {
    let lote = vec![3, 8, 2];
    let h = thread::spawn(move || {
        let total: i32 = lote.iter().sum();
        total
    });
    println!("total do lote: {}", h.join().unwrap());
}
