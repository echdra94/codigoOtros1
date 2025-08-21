const baseEndpoint = 'https://api.github.com';
const usersEndpoint = `${baseEndpoint}/users`;
const name = document.getElementsByClassName('name')[0]; // cambie a name y blog y el modo de llamar los elementos
const blog= document.getElementsByClassName('blog')[0];
const locacion = document.getElementsByClassName('locacion')[0]; // agregue location en el html pq no se mencionaba
// cambie el nombre de location por locacion ya que me marcaba un error por ser palabra reservada

async function displayUser(username) { //agregue async por el await quje mencionaba el const response
  //indicando que se trata de una funcion async promesa. 
  name.textContent = 'cargando...';
  try{ // agrgue un try y un catch mas abajo
     const response = await fetch(`${usersEndpoint}/${username}`); // devuelve a response 
     const data = await response.json(); // se declara data como respuesta del fethc
    console.log(data); // data no estaba declarado 
    name.textContent = data.name;
    blog.textContent = data.blog;
    locacion.textContent = data.location;
  }//try
  catch { //y agregue un catch 
  
  
  }//catch aqui el código si falla

}//async
 function handleError(err) {
  console.log('OH NO!');
  console.log(err);
  name.textContent = `Algo salió mal: ${err}`;
  blog.textContent = `Algo salió mal: ${err}`;
  locacion.textContent = `Algo salió mal: ${err}`;
}// funcion handelError
displayUser('stolinski').catch(handleError);