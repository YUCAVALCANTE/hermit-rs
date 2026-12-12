fn mostrar(l: Option<i32>) {
    match l {
        __0__ => println!("valor: {v}"),
        __1__ => println!("sem leitura"),
    }
}

fn main() {
    mostrar(Some(30));
    mostrar(None);
}
