https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB

https://developer.mozilla.org/en-US/docs/Web/API/IDBOpenDBRequest/upgradeneeded_event

https://developer.mozilla.org/en-US/docs/Web/API/IDBDatabase/createObjectStore


https://developer.mozilla.org/en-US/docs/Web/API/IDBFactory/open

(ctrl+shift+v)


![alt text](screenshots/image-3.png)




1. https://learn.microsoft.com/en-us/archive/blogs/synchronizer/stay-away-from-auto-increment-columns

"Unfortunately, auto-increment columns are not designed with sync in mind."

2. https://dexie.org/docs/cloud/consistency

"Avoid any conflict for add (insert) operations that occurs on different offline clients"

= takze v indexDB nepouzit autoIncrement, kterej cisluje zaznamy 1, 2, 3 atd automaticky. V offline first apliakci s vice zarizenimi to nefunguje ... kazde zarizeni cusluje samostatne, takze dva lidi, respektive dve dobrovolnice offline muzou zapsat dve ruzne kocky se stejnym ID 1 a pri synchronziace by se pak zaznamy prepsaly, mozna i promichaly. 

= autoIncrement teda ne a kazde kocce generovat ID na klientov pomoc crypto.randomUUID() 

(UUID je nahodny a prakticky unikatni kod, ktery vznikle i bez pripojeni k serveru, takze logicky (asi :D) nevzniknou konflikty)

v tom clanku od MSFT se pose ze automaticke cislovani se nehodi pro synchronziaci a v tom Dexie Claud se pise ze globalne unikatni ID zabranuji konfliktum pri vkaldani na offline klientech.

![alt text](screenshots/image-4.png)




22.12.2026

https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB


https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID

![alt text](screenshots/image-5.png)