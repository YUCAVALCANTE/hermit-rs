use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let contador = Arc::new(Mutex::new(0));
    let mut tarefas = Vec::new();
    for _ in 0..3 {
        let contador = Arc::clone(&contador);
        tarefas.push(thread::spawn(move || {
            *contador.lock().unwrap() += 1;
        }));
    }
    for t in tarefas {
        t.join().unwrap();
    }
    println!("Total: {}", *contador.lock().unwrap());
}
