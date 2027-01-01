let db; // promenna pro databazi

// databaze pro cattrack
const request = indexedDB.open('cattrack', 2); // verzi zvysim jenom pri zmene struktury a to jenom nahoru

// spusti se pri kazdem uspesnem otevreni databaze
request.onsuccess = (event) => {
    db = event.target.result; // ulozeni databaze do promenne db
    console.log('DB otevrena');
    console.log(db); // kontrola
    loadCats(); // nactu vsechny kocky pri otevreni databaze
}

request.onupgradeneeded = (event) => { // spusti se jenom pri prvnim otevreni databaze nebo pri zvyseni verze
    event.target.result.createObjectStore('cats', { keyPath: 'id' }); // vytvoreni tabulky cats s primarnim klicem id
    console.log('DB vytvorena');
}

const saveCat = (cat) => {
    const transaction = db.transaction(['cats'], 'readwrite'); // otevru zapisnik s tuzkou v ruce
    const store = transaction.objectStore('cats'); // nalistuju stranku cats
    const addRequest = store.add(cat); // zapisu kocku

    addRequest.onsuccess = () => {
        console.log('Kocka ulozena');
        loadCats(); // nactu vsechny kocky po pridani nove
    }

    addRequest.onerror = () => {
        console.log('Chyba pri ukladani:', addRequest.error);
    }
}

const loadCats = () => {
    const transaction = db.transaction(['cats'], 'readonly');
    const store = transaction.objectStore('cats');
    const getRequest = store.getAll(); // ziskam vsechny kocky

    getRequest.onsuccess = () => {
        const cats = getRequest.result;
        console.log('Nactene kocky:', cats);
        showCats(cats);
    }

    getRequest.onerror = () => {
        console.log('Chyba pri nacitani:', getRequest.error);
    }
}   

