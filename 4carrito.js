function Carrito() {
    this.productos = [];
    this.total = 0;
    this.agregar = function(nombre, precio){
        this.productos.push({nombre, precio})
        this.total = this.total + precio;
    };
    this.calcularDescuento = function() {
        if (this.total > 100) {
            let descuento = this.total * 0.10
            let totalDescuento = this.total - descuento
            console.log("Total: ", totalDescuento);
        } else if (this.total > 50 && this.total <= 100) {
            let descuento = this.total * 0.05
            let totalDescuento = this.total - descuento
            console.log("Total: ", totalDescuento);
        } else {
            console.log("Total:",this.total);
            
        }
    }
}

const usuario = new Carrito()

usuario.agregar("aretes", 15);
usuario.agregar("collar", 25);
usuario.agregar("reloj", 20);
usuario.calcularDescuento();

