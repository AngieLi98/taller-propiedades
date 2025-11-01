function Reproductor() {
    this.estado = "detenido";
    this.play = function() {
        if (this.estado === "detenido" || this.estado === "pausado"){
            this.estado = "reproduciendo"
            console.log("reproduciendo música...");
        } else if (this.estado === "reproduciendo") {
            console.log("Ya se está reproduciendo música.");
        }
    };
    this.pausar = function() {
        if (this.estado === "reproduciendo"){
            this.estado = "pausado"
            console.log("Música pausada.");
        } else {
            console.log("No hay música reproduciéndose.");
        }
    };
    this.detener = function() {
        if (this.estado === "detenido"){
            console.log("Música detenida.");
        }
    }
}

const musica = new Reproductor() 

musica.play()
musica.pausar()
musica.detener()