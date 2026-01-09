let finaleBoldJob = false;
let finaleItalicJob = false;
let finaleUnderlineJob = false;
let finaleColorJob = "black";

document.addEventListener("DOMContentLoaded", (event) => {

    let checkBoxesJob = document.querySelectorAll("input.checkboxJob");

    console.log(checkBoxesJob);

    checkBoxesJob.forEach(border =>{

        border.addEventListener('change', (event) =>{


            if(border.checked && border.name == "bold_job"){

                finaleBoldJob = true;

                console.log("gras");
            }

            if(border.checked && border.name == "italic_job"){

                finaleItalicJob = true;
                console.log("italique");
            }

            if(border.checked && border.name == "underline_job"){

                finaleUnderlineJob = true;
                console.log("souligne");
            }




        });



    });

const colorText = document.querySelector("#color_job");

colorText.addEventListener("change", (event)=>{

    console.log(event.target.value);
    finaleColorJob = event.target.value;


});

});