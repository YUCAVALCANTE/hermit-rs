fn main() {
//>>
    let leituras = vec![4, 9, 15];
    let dobradas: Vec<i32> = leituras.iter().map(|x| x * 2).collect();
    let total: i32 = dobradas.iter().sum();
    println!("{dobradas:?} somam {total}");
//<<
}
