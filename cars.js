leerCars( );
function leerCars() {
	
	cars = JSON.parse(localStorage.getItem('cars'));
	if (cars==null) {
		cars = new Array();
	}
	carsMap = cars.map(addLista);
	function addLista(item,index) {
		itemLista = '';
		if (item !==null) {
			itemLista =item._marca+' '+item._color+' '+item._precio+
				' <button onclick="borrarcars('+index+')">Borrar</button> '+
				' <button onclick="modificar1cars('+index+')">Modificar</button> <br>'
				;
			
		} else {
			itemLista=null;
		}
		return itemLista;
	}
	console.log(carsMap);
	carsMap.sort();
	console.log(carsMap);
	document.getElementById(cars).innerHTML=carsMap.join(' ');
}

function anadircars() {
	marca = document.getElementById('marca').value;
	color = document.getElementById('color').value;
	precio = document.getElementById('precio').value;
	fecha = document.getElementById('fecha').value;
	cars.push(new car(marca,color,precio,fecha));
	
	carsJSON = JSON.stringify(cars);
	
	localStorage.setItem('cars',carsJSON);
	leercars();
}
function borrarcaars(ind) {
	delete(cars[ind]);
	
	personasJSON = JSON.stringify(personas);
	
	localStorage.setItem('cars',carsJSON);
	leercars();
}
function modificar1cars(ind) {
	per = cars[ind];
	document.getElementById('marca').value=per._marca;
	document.getElementById('color').value=per._color;
	document.getElementById('precio').value=per._precio;
	document.getElementById('fecha').value=per._fecha;
	document.getElementById('numId').value=ind;
	document.getElementById('boton').value="Modificar cars";
	document.getElementById('boton').onclick = modificar2cars;
}
