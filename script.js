// theme all bg color change 
document.getElementById("theme-btn").addEventListener("click" , function(){
           const fullBgColor = document.getElementById('full-bd-color');
           const numbers = '0123456789ABCDEFGHIJKLMNOPQRST';
          let bgColor = '#';
          for (let i = 0; i < 6 ; i++) {
            const number =  numbers[Math.floor(Math.random() * 16)];
            bgColor += number
            console.log(number)
          }
       fullBgColor.style.backgroundColor =bgColor
})  
 