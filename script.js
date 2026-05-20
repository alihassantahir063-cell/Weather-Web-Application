let search = document.querySelector(".search");

let temp = document.querySelector(".temp");
let city = document.querySelector(".city");

let humidity = document.querySelector(".humidity");
let wind = document.querySelector(".wind");
let button = document.querySelector(".searchbutton");
let  icon = document.querySelector(".weather-icon");




const api_key = "8e9a2b5d6fa2493f89f164019262404";


async function getweatherdata(){
     try{
      const response = await fetch( `http://api.weatherapi.com/v1/current.json?key=${api_key}&q=${search.value}`)
      if(response.status != 200){
            return alert("you enter a wrong city name");
      }
      const res = await response.json();
      return res;
     }
     catch(error){
        console.error("Error fetching weather:", error);
        alert("you enter a wrong city name!");

     }
}



button.addEventListener("click",async function(){
        let data = await  getweatherdata();
        if(data){
         let iconUrl = data.current.condition.icon;
        icon.setAttribute("src",`https:${iconUrl}`);
        temp.textContent = data.current.temp_c;
        city.textContent = data.location.name;
        wind.textContent = data.current.wind_kph;
        humidity.textContent = data.current.humidity;
        }
    
})

button.addEventListener("mouseenter",function(){
     gsap.to(button,{
        scale:1.2,
        duration:0.7
    })
})



button.addEventListener("mouseleave",function(){
    gsap.to(button,{
        scale:1,
        duration:0.7
    })
 
})


search.addEventListener("focus",function(){
    gsap.to(search,{
        scale:1.1,
        duration:0.7
    })
 
})

search.addEventListener("mouseleave",function(){
    gsap.to(search,{
        scale:1,
        duration:0.7
    })
 
})