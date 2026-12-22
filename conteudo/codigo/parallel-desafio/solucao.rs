use std::sync::mpsc;
use std::thread;

fn somar_em_paralelo(partes: Vec<Vec<u32>>) -> u32 {
    let (tx, rx) = mpsc::channel();
    for parte in partes {
        let tx = tx.clone(); // cada thread leva o seu transmissor
        thread::spawn(move || {
            let soma: u32 = parte.iter().sum();
            tx.send(soma).unwrap();
        });
    }
    drop(tx); // sem este, o recebimento esperaria para sempre
    rx.iter().sum()
}
