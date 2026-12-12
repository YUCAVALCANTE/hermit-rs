use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        tx.send(String::from("relatório do setor A")).unwrap();
    });
    let mensagem = rx.recv().unwrap();
    println!("Console recebeu: {mensagem}");
}
