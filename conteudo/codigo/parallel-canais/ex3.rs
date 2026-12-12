use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    for setor in ["A", "B", "C"] {
        let tx = tx.clone();
        thread::spawn(move || {
            tx.send(format!("setor {setor} ok")).unwrap();
        });
    }
    drop(tx);
    let mut relatorios: Vec<String> = rx.iter().collect();
    relatorios.sort();
    println!("{relatorios:?}");
}
