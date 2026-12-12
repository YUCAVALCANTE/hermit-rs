fn somar(lista: __0__) -> i32 {
    let mut total = 0;
    for n in lista {
        total += n;
    }
    total
}

fn main() {
    let caixas = vec![3, 8, 2];
    let total = somar(__1__);
    println!("total {total}, lista {caixas:?}");
}
