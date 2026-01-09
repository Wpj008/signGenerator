let finaleBoldTel = false;
let finaleItalicTel = false;
let finaleUnderlineTel = false;
let finaleColorTel = false;

document.addEventListener("DOMContentLoaded", (event) => {


    let checkBoxesTel = document.querySelectorAll("input.checkboxTel");

    console.log(checkBoxesTel);

    checkBoxesTel.forEach(border =>{

        border.addEventListener('change', (event) =>{


            if(border.checked && border.name == "bold_Tel"){

                finaleBoldTel = true;

                console.log("gras");
            }

            if(border.checked && border.name == "italic_Tel"){

                finaleItalicTel = true;
                console.log("italique");
            }

            if(border.checked && border.name == "underline_Tel"){

                finaleUnderlineTel = true;
                console.log("souligne");
            }




        });



    });

const colorText = document.querySelector("#color_Tel");

colorText.addEventListener("change", (event)=>{

    console.log(event.target.value);
    finaleColorTel = event.target.value;


});

});