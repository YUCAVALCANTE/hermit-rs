use std::thread;

fn main() {
    let trabalhador = thread::spawn(|| {
        println!("Setor B trabalhando em paralelo");
        7
    });
    let resultado = trabalhador.join().unwrap();
    println!("Setor B entregou {resultado}");
}
