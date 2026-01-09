let copy = document.getElementById("copy");



document.addEventListener("DOMContentLoaded", (event) => {

    let currentDispo;
    let areaContainer = document.getElementById("area_contenaire");
    areaContainer.style.display = "none";
   
 

        copy.addEventListener("click", (event)=>{
         

            event.preventDefault();

          


    //regarder quel disposition est active

    if(finaleDispo == "left"){

        currentDispo = document.getElementById("container_one");
        console.log(currentDispo);

           

    } else  if(finaleDispo == "center"){

        currentDispo = document.getElementById("container_two");
        console.log(currentDispo);

    } else  if(finaleDispo == "right"){

        currentDispo = document.getElementById("container_three");

        console.log(currentDispo);
        
    } else{
        return;
    }

    console.log(currentDispo);

    //copier le code de la disposition active

    let textarea = document.getElementById("signform");
    areaContainer.style.display = "block";
    textarea.value = currentDispo.innerHTML;




})


})