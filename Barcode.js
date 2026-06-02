const generateBtn = document.querySelector(".generate-btn");


const generateBarcode = () => {
    const input = document.querySelector(".input-btn").value;
    if (input.trim() !== "") {
        JsBarcode(".barcode", input, {
            height: 100,
            displayValue: true,
        });
    } else {
        alert("Please enter a valid text or number to generate a barcode.");
    }
};

generateBtn.addEventListener("click", generateBarcode);








var forgot, text_colour;
forgot = document.querySelector('.forgot');
text_colour = document.querySelector('.text_colour');


var forgot, text_Below;
forgot = document.querySelector('.forgot');
text_Below = document.querySelector('.text_Below');

var Select_Colour = document.querySelectorAll('.Select_Colour');
var button = document.querySelector('.main button');
var colorArray = ['#ffad00', '#ff6347', '#0bda51', '#006994', '#8339b3']

Select_Colour.forEach(item => {
    item.addEventListener('click', () => {
        var getItemNumber = item.getAttribute('data-number');
        /*document.body.style.backgroundColor = colorArray[getItemNumber - 1];*/
        button.style.backgroundColor = colorArray[getItemNumber - 1];
        text_colour.style.color = colorArray[getItemNumber - 1];
        text_Below.style.color = colorArray[getItemNumber - 1];
       
    })
})

 /*document.body.style.backgroundColor = colorArray[0];*/
        button.style.backgroundColor = colorArray[0];
        text_colour.style.color = colorArray[0];
        text_Below.style.color = colorArray[0];
       

