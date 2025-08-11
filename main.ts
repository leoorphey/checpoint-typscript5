// 1. Définition de l'interface Vehicle
interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void; // Méthode qui ne retourne rien
}

// 2. Classe Car qui implémente l'interface Vehicle
class Car implements Vehicle {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start(): void {
        console.log("Le moteur de la voiture a démarré");
    }
}

// 3. Création d'une instance de Car
const myCar = new Car("Toyota", "Corolla", 2022);

// 4. Appel de la méthode start
myCar.start();
