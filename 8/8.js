class Car{
    constructor(marka,model,rok){
        this.marka = marka
        this.model = model
        this.rok = rok
    }

    dispayinfo(){
        return "Car" + this.marka + ", " + this.model + " Year: " + this.rok
    }
}

const przycisk = document.getElementById('dodaj');

przycisk.addEventListener('click', function() {
    const Auto = new Car(
        document.getElementById('model').value,
        document.getElementById('marka').value,
        parseInt(document.getElementById('rok').value, 10));
    const div = document.getElementById('result');
    div.innerHTML = Auto.dispayinfo();
});
