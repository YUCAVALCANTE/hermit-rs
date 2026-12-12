use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    thread::spawn(__0__ || {
        tx.send(42).unwrap();
    });
    let v = rx.__1__().unwrap();
    println!("recebido: leitura {v}");
}
