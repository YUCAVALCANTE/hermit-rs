use std::thread;

fn main() {
    let nome = String::from("setor B");
    let h = thread::spawn(|| {
        println!("trabalhando no {nome}");
    });
    h.join().unwrap();
}
