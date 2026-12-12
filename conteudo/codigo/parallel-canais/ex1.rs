use std::thread;

fn main() {
    let h = thread::spawn(|| {
        let mut soma = 0;
        for i in 1..=4 {
            soma += i;
        }
        soma
    });
    let resultado = h.join().unwrap();
    println!("o trabalhador somou {resultado}");
}
