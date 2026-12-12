use std::thread;

fn main() {
//>>
    let dados = vec![1, 2, 3];
    let h = thread::spawn(move || dados.len());
    let n = h.join().unwrap();
    println!("a thread contou {n} itens");
//<<
}
