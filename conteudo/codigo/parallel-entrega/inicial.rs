use std::sync::mpsc;
use std::thread;

fn entregas() -> Vec<String> {
    let (tx, rx) = mpsc::channel();
    let a = thread::spawn(move || {
        tx.send(String::from("setor A")).unwrap();
    });
    let b = thread::spawn(move || {
        tx.send(String::from("setor B")).unwrap();
    });
    a.join().unwrap();
    b.join().unwrap();
    let mut recebidas: Vec<String> = rx.iter().collect();
    recebidas.sort();
    recebidas
}
