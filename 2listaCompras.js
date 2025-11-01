function ListaCompras() {
    this.productos = [];
    this.agregar = function(producto){
        this.productos.push(producto)
    };
    this.mostrar = function(){
        for (let i = 0; i < this.productos.length; i++){
            console.log(i + 1, this.productos[i]);  
        }
    }
}

const lista = new ListaCompras();

lista.agregar("leche");
lista.agregar("queso");
lista.agregar("yorgut");

lista.mostrar()