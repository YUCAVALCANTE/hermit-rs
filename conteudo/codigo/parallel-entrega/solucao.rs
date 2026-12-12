use std::sync::mpsc;
use std::thread;

fn entregas() -> Vec<String> {
    let (tx, rx) = mpsc::channel();
    let tx_b = tx.clone(); // cada trabalhador leva o seu transmissor
    let a = thread::spawn(move || {
        tx.send(String::from("setor A")).unwrap();
    });
    let b = thread::spawn(move || {
        tx_b.send(String::from("setor B")).unwrap();
    });
    a.join().unwrap();
    b.join().unwrap();
    // ordena: não dá para supor quem chega primeiro
    let mut recebidas: Vec<String> = rx.iter().collect();
    recebidas.sort();
    recebidas
}
