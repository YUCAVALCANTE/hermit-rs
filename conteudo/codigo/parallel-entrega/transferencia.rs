use std::thread;

fn main() {
    let lote = vec![1, 2, 3];
    let t = thread::spawn(|| {
        println!("{:?}", lote);
    });
    t.join().unwrap();
}
