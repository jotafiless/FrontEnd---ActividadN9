var listMemb = new Array()
var ventana

function test(){
    window.alert('Hola')
}


function Miembro(id, name, genre){
    this.id = id
    this.name = name
    this.genre = genre

    this.getId = function(){
        return this.id
    }
    this.getName = function(){
        return this.name
    }
    this.getGenre = function(){
        return this.genre
    }
    this.setId = function(newId){
        this.id = newId
    }
    this.verAll = function(){
        window.alert(this.id+"-"+this.name+"-"+this.genre)
    }
}

function loadList(){
    listMemb[0] = new Miembro(55,'Pepe','Masculino')
    listMemb[1] = new Miembro(52,'Pascuala','Femenino')
    listMemb[2] = new Miembro(15,'Santi','Masculino')
    listMemb.push(new Miembro(33,'Luna','Femenino'))
    listMemb.unshift(new Miembro(10,'Mila','Femenino'))
    listMemb[listMemb.length] = new Miembro(11,'Aramís','Masculino')
}

function verMiembros(){
    for (let index = 0; index < listMemb.length; index++) {
        listMemb[index].verAll()        
    }
} 

function agregarMiembro(){
    var ide = parseInt(document.getElementById("boxId").value)
    var nom = document.getElementById("boxName").value
    var gen = document.getElementsByName("genre")
    var sel
    for (let index = 0; index < gen.length; index++) {
        if (gen[index].checked)
            sel = gen[index].value        
    }
    if (sel){
        listMemb.push(new Miembro(ide,nom,sel))
        window.alert('Agregado Ok!')
        }
    else
        ("Agrega elementos en el text")
}
/* Coloque todos los elementos a ver que existen en listmenmb en la ventana, asi al momento de querer eliminar algo o actualizar es facil identificarlooooss :) */
/* Profe si ve de esta manera el window open es que aprendi desde internet que se puede colocar de forma mas ordenada y entendible al momento de programar el contenido, ocupando content que es la variable con += asi va agregando distinto texto y no sobreponiendo  */
function verMiembroVentana(){
    ventana = window.open("","","height=500,width=700")
    content = "<html><head><title>Lista de Miembros</title></head>"
    content += "<body bgcolor='white'>"
    content += "<center>"
    content += "<h1>Lista de Miembros</h1>"
    content += "<table border='1' cellpadding='10'>"
    content += "<tr>"
    content += "<th>ID</th>"
    content += "<th>Nombre</th>"
    content += "<th>Género</th>"
    content += "</tr>"
    for (let index = 0; index < listMemb.length; index++) {
    content += "<tr>"
    content += "<td>" + listMemb[index].getId() + "</td>"
    content += "<td>" + listMemb[index].getName() + "</td>"
    content += "<td>" + listMemb[index].getGenre() + "</td>"
    content += "</tr>"
    }
    content += "</table>"
    content += "</center>"
    content += "</body></html>"
    ventana.document.write(content)
}
function EliminarMiembro(){
    var ide = parseInt(document.getElementById("boxId").value)
    var nom = document.getElementById("boxName").value
    var gen = document.getElementsByName("genre")
    var encontrado = false
    for (let index = 0; index < gen.length; index++)
        if (listMemb[index].getId() == ide){
            /*Aprendi y descubri el splice que sirve tanto para actualizar algo o eliminarlo, el index es como decir la posicion de eliminar y el 1 dice cuantos elementos eliminar. Lo saque de w3 schools :)*/
            listMemb.splice(index, 1)
            encontrado = true
            break
        }
        /*Me acabo de dar cuenta que el if, else, elif se ocupa igual que en python xd */
        if(encontrado)
            window.alert("Miembro eliminado correctamente!")
        else
            window.alert("Miembro no encontrado!")
    }
function ActualizarMiembro(){
    var ide = parseInt(document.getElementById("boxId").value)
    var nom = document.getElementById("boxName").value
    var gen = document.getElementsByName("genre")
    var sel

    for (let index = 0; index < gen.length; index++) {
        if (gen[index].checked)
            sel = gen[index].value
    }
    var encontrado = false

    for (let index = 0; index < listMemb.length; index++) {
        if(listMemb[index].getId() == ide){

        listMemb[index].name = nom
        listMemb[index].genre = sel

        encontrado = true
        break
        }
    }
    if(encontrado)
        window.alert("Miembro actualizado correctamente!")
    else
        window.alert("Miembro no encontrado!")
}
/* Profe si ve de esta manera el window open es que aprendi desde internet que se puede colocar de forma mas ordenada y entendible al momento de programar el contenido, ocupando content que es la variable con += asi va agregando distinto texto y no sobreponiendo  */
function Instrucciones(){

    ventana = window.open("","","height=500,width=700")
    content = "<html><head><title>Instrucciones</title></head><body bgcolor='lightblue'>"
    content += "<center>"
    content += "<h1>Instrucciones del Sistema</h1>"
    content += "<h3>Botón Agregar Miembro</h3>"
    content += "<p>Permite agregar un nuevo miembro ingresando ID, nombre y género.</p>"
    content += "<h3>Botón Ver Miembros</h3>"
    content += "<p>Muestra la lista completa de miembros registrados en el sistema.</p>"
    content += "<h3>Botón Actualizar Miembro</h3>"
    content += "<p>Permite actualizar la información de un miembro utilizando su ID. Se puede modificar el nombre y género.</p>"
    content += "<h3>Botón Eliminar Miembro</h3>"
    content += "<p>Permite eliminar un miembro del sistema ingresando su ID.</p>"
    content += "<h3>Funcionamiento General</h3>"
    content += "<p>El sistema trabaja mediante arreglos y programación orientada a objetos en JavaScript.</p>"
    content += "</center>"
    content += "</body></html>"
    ventana.document.write(content)
}