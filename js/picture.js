let  finalePictureBorder;

document.addEventListener("DOMContentLoaded", (event) => {

    const pictureBorders = document.querySelectorAll("input[name ='circle_picture']");
    console.log(pictureBorders);

    pictureBorders.forEach(border =>{

        border.addEventListener('change', (event) =>{

            const borderValue = event.target.value;

            console.log("valeur choisie : ", borderValue);
            finalePictureBorder = borderValue;
            console.log( finalePictureBorder);




        });



    });


});