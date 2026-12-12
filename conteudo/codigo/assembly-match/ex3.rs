fn main() {
    for carga in [5, 50, 95] {
        match carga {
            0..=20 => println!("{carga}: baixa"),
            c if c > 90 => println!("{c}: perigo!"),
            _ => println!("{carga}: normal"),
        }
    }
}
