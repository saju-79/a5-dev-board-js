// theme all bg color change 
document.getElementById("theme-btn").addEventListener("click" , function(){
           const fullBgColor = document.getElementById('full-bd-color');
           const numbers = '0123456789ABCDEFGHIJKLMNOPQRST';
          let bgColor = '#';
          for (let i = 0; i < 6 ; i++) {
            const number =  numbers[Math.floor(Math.random() * 16)];
            bgColor += number
          } 
       fullBgColor.style.backgroundColor =bgColor
})  
/**button daynamic */
document.getElementById('btn-compled').addEventListener("click", function(){
    document.getElementById('btn-compled').style.backgroundColor = "red";
    const mainNumber = document.getElementById("main-number").innerText;
    
    const headerNmuber = document.getElementById("header-number").innerText;
         const sum = 0;
      for (let i = 0; i < 6; i++) {
        
        
      }
    console.log(sum)
})