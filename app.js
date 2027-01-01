
const catForm = document.getElementById('catForm');

catForm.addEventListener('submit', (event) => {
    event.preventDefault(); // stranka se neobnovi
    const catName = document.getElementById('catName').value;
    const catPhoto = document.getElementById('catPhoto').files[0];
    
    console.log(catPhoto);  

    const cat = {
        id: crypto.randomUUID(),
        name: catName,
        gender: document.getElementById('catGender').value,
        neutered: document.getElementById('catNeutered').value,
        photo: catPhoto ? catPhoto : null}; //  kdyz fotka je tak se ulozi jinak je nepovinna 
    
    console.log(cat);
    saveCat(cat);
    document.getElementById('catMessage').textContent = 'Kočka byla přidána.';
    setTimeout(() => {
        document.getElementById('catMessage').textContent = '';
    }, 10000); //  zprava zmizi po 10 sekundach
    
    catForm.reset(); // vymazani formulare
});

const showCats = (cats) => {
    const catList = document.getElementById('catList');
    
    catList.textContent = ''; // vyprazdnim seznam jian kse mi furt nacitaji kocky a nechci aby se mi opakovaly
    cats.forEach (cat => {
        const listItem = document.createElement('li');       //novy radek
        listItem.textContent = cat.name;    
        if (cat.photo) {                                        // jen kdyz fotku ma
            const img = document.createElement('img');       
            img.src = URL.createObjectURL(cat.photo);           // docasny odkaz na fotku
            img.alt = cat.name;                                 // popis pro ctecky
            img.width = 100;                                    // at neni pres celou stranku
            listItem.appendChild(img);                          // pridej do radku
        }
        // nnapisem do nej jmeno
        catList.appendChild(listItem);                     //pridame ho do seznamu
    });
}  

