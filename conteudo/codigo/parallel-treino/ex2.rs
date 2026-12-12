use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let contador = Arc::new(Mutex::new(0));
    let mut alcas = Vec::new();
    for _ in 0..3 {
        let c = __0__;
        alcas.push(thread::spawn(move || {
            *c.__1__().unwrap() += 1;
        }));
    }
    for a in alcas {
        a.join().unwrap();
    }
    println!("contador: {}", *contador.lock().unwrap());
}
