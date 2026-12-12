// T: PartialOrd diz que T precisa saber se comparar com >
fn maior<T: PartialOrd>(a: T, b: T) -> T {
    if a > b {
        a
    } else {
        b
    }
}
