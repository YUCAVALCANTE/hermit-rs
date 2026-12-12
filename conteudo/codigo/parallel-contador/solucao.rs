use std::sync::{Arc, Mutex};
use std::thread;

fn contar() -> u32 {
    // Arc é o contador de donos que pode ser compartilhado entre threads
    let total = Arc::new(Mutex::new(0));
    let mut tarefas = Vec::new();
    for _ in 0..4 {
        let total = Arc::clone(&total);
        tarefas.push(thread::spawn(move || {
            *total.lock().unwrap() += 1;
        }));
    }
    for t in tarefas {
        t.join().unwrap();
    }
    let valor = *total.lock().unwrap();
    valor
}
