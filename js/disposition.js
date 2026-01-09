let finaleDispo;

document.addEventListener("DOMContentLoaded", (event) => {

 
    const dispositions = document.querySelectorAll("input[name ='structure']");
    console.log(dispositions);

    dispositions.forEach(dispo =>{

        dispo.addEventListener('change', (event) =>{

            const dispoValue = event.target.value;

            console.log("valeur choisie : ", dispoValue);
            finaleDispo = dispoValue;
            console.log(finaleDispo);




        });



    });


});