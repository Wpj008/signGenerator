let leftContenaire = document.querySelector("#container_one");
let centerContenaire = document.querySelector("#container_two");
let rightContenaire = document.querySelector("#container_three");


leftContenaire.style.display = "none";
centerContenaire.style.display = "none";
rightContenaire.style.display = "none";


document.addEventListener("DOMContentLoaded", (event) => {

        let nameInput = document.querySelector("#nameAndSurname");
        let pictureInput = document.querySelector("#picture");
        let mailInput = document.querySelector("#mail");
        let jobInput = document.querySelector("#job");
        let telInput = document.querySelector("#Tel");
        let generateButton = document.querySelector("#generate");


    generateButton.addEventListener("click",(event)=>{

        event.preventDefault();
        let name = nameInput.value;
        let picture = pictureInput.value;
        let mail = mailInput.value;
        let job = jobInput.value;
        let tel = telInput.value;
       

       let signName = document.querySelectorAll(".sign_name");
       let signMail = document.querySelectorAll(".sign_mail");
       let signJob = document.querySelectorAll(".sign_job");
       let signTel = document.querySelectorAll(".sign_tel");
       let signPicture = document.querySelectorAll(".sign_picture");

       // design champs nom et prenom
       signName.forEach(sign =>{
        sign.textContent = name;

        if(finaleBoldName == true){

            sign.style.fontWeight = "bold";
        
        }  if(finaleItalicName == true){

            sign.style.fontStyle = "italic";
        
        }  if(finaleUnderlineName == true){

            sign.style.textDecoration = "underline";
        }

        if(finaleColorName !== "black"){

            sign.style.color = finaleColorName;
        }

       });

        //design champs adresse mail

        signMail.forEach(sign =>{
        sign.textContent = mail;

        if(finaleBoldMail == true){

            sign.style.fontWeight = "bold";
        
        }  if(finaleItalicMail == true){

            sign.style.fontStyle = "italic";
        
        }  if(finaleUnderlineMail == true){

            sign.style.textDecoration = "underline";
        }

        if(finaleColorMail !== "black"){

            sign.style.color = finaleColorMail;
        }

       });

       //design champs job

       signJob.forEach(sign =>{
        sign.textContent = job;

        if(finaleBoldJob == true){

            sign.style.fontWeight = "bold";
        
        }  if(finaleItalicJob == true){

            sign.style.fontStyle = "italic";
        
        }  if(finaleUnderlineJob == true){

            sign.style.textDecoration = "underline";
        }

        if(finaleColorJob !== "black"){

            sign.style.color = finaleColorJob;
        }

       });

       //design champs tel

       signTel.forEach(sign =>{
        sign.textContent = tel;

        if(finaleBoldTel == true){

            sign.style.fontWeight = "bold";
        
        }  if(finaleItalicTel == true){

            sign.style.fontStyle = "italic";
        
        }  if(finaleUnderlineTel == true){

            sign.style.textDecoration = "underline";
        }

        if(finaleColorTel !== "black"){

            sign.style.color = finaleColorTel;
        }

       });

       signPicture.forEach(sign =>{
        sign.src= picture;

       });


       if(finaleDispo === "left"){

        leftContenaire.style.display = "block";
        centerContenaire.style.display = "none";
        rightContenaire.style.display = "none";

       } else if(finaleDispo === "center"){

        leftContenaire.style.display = "none";
        centerContenaire.style.display = "block";
        rightContenaire.style.display = "none";

       } else if(finaleDispo === "right"){

        leftContenaire.style.display = "none";
        centerContenaire.style.display = "none";
        rightContenaire.style.display = "block";

       }


    });


    
});