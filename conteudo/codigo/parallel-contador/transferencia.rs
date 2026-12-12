use std::rc::Rc;

fn main() {
    let peca = Rc::new(String::from("ENG-7"));
    let outra = Rc::clone(&peca);
    println!("{} {} donos: {}", peca, outra, Rc::strong_count(&peca));
}
