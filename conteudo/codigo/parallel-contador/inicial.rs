use std::rc::Rc;
use std::sync::Mutex;
use std::thread;

fn contar() -> u32 {
    let total = Rc::new(Mutex::new(0));
    let mut tarefas = Vec::new();
    for _ in 0..4 {
        let total = Rc::clone(&total);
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
