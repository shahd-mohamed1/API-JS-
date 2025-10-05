var arrayCity = [];
 async function weather(city){
   try{
      var response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=9f1cea59d1bb4ea2afc193601251609&q=${city}&days=3`);
    var data = await response.json();
   arrayCity = [data];
    console.log(arrayCity);
    display();
   }catch(x){
      console.log(x);
   }
 }
 weather("luxor");
 function display(){
  function getDay(x){
         for(var i = 0 ; i < arrayCity.length ; i++){
     let dateStr = `${arrayCity[i].forecast.forecastday[x].date}`;
           let dateObj = new Date(dateStr);
           let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
           let dayName = days[dateObj.getDay()];
           return dayName ;
  }
}
  function getmonth(x){
    let dateStr = `${arrayCity[0].forecast.forecastday[x].date}`;
let dateObj = new Date(dateStr);
let months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
let monthName = months[dateObj.getMonth()];
let dayNum = dateObj.getDate();
let customFormat =  dayNum +  monthName;
    return  customFormat;
  }
      var cartoona="";
      for(var i = 0 ; i <arrayCity.length ; i++){
          cartoona+=`<div class="col-md-4">
                      <div class="card1 mt-5">
                        <div class="text1 w-100 d-flex justify-content-center justify-content-between  ">
                          <p class="ms-2 mt-2">${getDay(0)}</p>
                          <p class="me-2 mt-2">${getmonth(0)}</p>
                        </div>
                        <div class="text2 p-3" > 
                             <p class="fw-bold">${arrayCity[i].location.name}</p>
                             <h1 class="text-white fw-bold  c22">${arrayCity[i].current.temp_c}<sup>o</sup>C</h1>
                             <img src= "https:${arrayCity[i].current.condition.icon}">     
                             <p class="contect2  mb-0">${arrayCity[i].current.condition.text}</p>
                            </div>
                        <div class="d-flex gap-3 p-3 mt-0">
                          <p> 
                     <img src="image/icon3.png"  class="w-25"> 20% </p>
                         <p><img src="image/icon2.png" alt="" class="w-25"> 18km/h</p>
                          <p> <img src="image/icon1.png" class="w-25"> East </p>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-4">
                      <div class="card2 mt-5">
                        <div class="text1 w-100 d-flex justify-content-center mb-5">
                            <p class="ms-2 mt-2">${getDay(1)}</p>
                        </div>
                        <div class="text2 p-3" > 
                          <img src="https:${arrayCity[i].forecast.forecastday[1].day.condition.icon}" class="d-block m-auto mb-4">     
                             <h1 class="text-white  fs-4 fw-bold text-center">${arrayCity[i].forecast.forecastday[1].day.maxtemp_c}<sup>o</sup>C</h1>
                             <p class="  contect1 fs-6 text-center fw-bold mb-4">${arrayCity[i].forecast.forecastday[1].day.mintemp_c}<sup>o</sup></p>
                             <p class="contect2 mb-0 text-center">${arrayCity[i].forecast.forecastday[1].day.condition.text}</p>
                            </div>
                      </div>
                    </div>
                    <div class="col-md-4">
                      <div class="card3 mt-5">
                        <div class="text1 w-100 d-flex justify-content-center mb-5">
                          <p class="ms-2 mt-2">${getDay(2)}</p>
                        </div>
                        <div class="text2 p-3" > 
                          <img src="https:${arrayCity[i].forecast.forecastday[2].day.condition.icon}" class="d-block m-auto mb-4">     
                             <h1 class="text-white  fs-4 text-center fw-bold">${arrayCity[i].forecast.forecastday[2].day.maxtemp_c}<sup>o</sup>C</h1>
                             <p class=" contect1  fs-6 text-center mb-4 fw-bold">${arrayCity[i].forecast.forecastday[2].day.mintemp_c}<sup>o</sup></p>
                             <p class="contect2 mb-0 text-center">${arrayCity[i].forecast.forecastday[2].day.condition.text}</p>
                            </div>
                      </div>
                    </div>`
      document.getElementById("text").innerHTML=cartoona;
 }
}
var input = document.getElementById("demo");
 function search(){
      if (input.value != ""){
        console.log(input.value);
        weather(input.value);
      }
      else{
        console.log('Please enter your country');
      }
 }