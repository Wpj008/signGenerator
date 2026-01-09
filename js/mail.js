let finaleBoldMail = false;
let finaleItalicMail = false;
let finaleUnderlineMail = false;
let finaleColorMail = "black";

document.addEventListener("DOMContentLoaded", (event) => {

   

    let checkBoxesMail = document.querySelectorAll("input.checkboxMail");

    console.log(checkBoxesMail);

    checkBoxesMail.forEach(border =>{

        border.addEventListener('change', (event) =>{


            if(border.checked && border.name == "bold_mail"){

                finaleBoldMail = true;

                console.log("gras");
            }

            if(border.checked && border.name == "italic_mail"){

                finaleItalicMail = true;
                console.log("italique");
            }

            if(border.checked && border.name == "underline_mail"){

                finaleUnderlineMail = true;
                console.log("souligne");
            }




        });



    });

const colorText = document.querySelector("#color_mail");

colorText.addEventListener("change", (event)=>{

    console.log(event.target.value);
    finaleColorMail = event.target.value;


});

});