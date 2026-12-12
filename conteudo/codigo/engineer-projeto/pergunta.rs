fn main() {
    let mut estoque: u32 = 2;
    let pedido = 3;
    if estoque >= pedido {
        estoque -= pedido;
        println!("entregue, restam {estoque}");
    } else {
        println!("pedido recusado, restam {estoque}");
    }
}
