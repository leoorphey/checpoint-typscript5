// 2. Classe Car qui implémente l'interface Vehicle
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Le moteur de la voiture a démarré");
    };
    return Car;
}());
// 3. Création d'une instance de Car
var myCar = new Car("Toyota", "Corolla", 2022);
// 4. Appel de la méthode start
myCar.start();
