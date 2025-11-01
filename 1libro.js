function Libro(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
    this.prestado = false;
    this.prestar = function() { 
        if (!this.prestado) { 
            this.prestado = true; 
            return `"${this.titulo}" ha sido prestado `; 
        } else { 
            return `Error: "${this.titulo}" ya está prestado.`; } };
}

const libro1 = new Libro("orgullo y prejuicio", "Jane Auten");
const libro2 = new Libro("la ultima cazadora", "elizabeth May");

console.log(libro1.prestar());
console.log(libro2.prestar());
console.log(libro1.prestar());

