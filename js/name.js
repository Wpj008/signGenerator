let finaleBoldName = false;
let finaleItalicName = false;
let finaleUnderlineName = false;
let finaleColorName = "black";

document.addEventListener("DOMContentLoaded", (event) => {


    let checkBoxesName = document.querySelectorAll("input.checkboxName");

    console.log(checkBoxesName);

    checkBoxesName.forEach(border =>{

        border.addEventListener('change', (event) =>{


            if(border.checked && border.name == "bold_name"){

                finaleBoldName = true;

                //console.log("gras");
            }

            if(border.checked && border.name == "italic_name"){

                finaleItalicName = true;
                //console.log("italique");
            }

            if(border.checked && border.name == "underline_name"){

                finaleUnderlineName = true;
                //console.log("souligne");
            }




        });



    });

const colorText = document.querySelector("#color_name");

colorText.addEventListener("change", (event)=>{

    console.log(event.target.value);
    finaleColorName = event.target.value;


});

});