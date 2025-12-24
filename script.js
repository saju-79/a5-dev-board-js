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
const btns = document.querySelectorAll(".complete-btn");
const detils = [];
for(let btn of btns){
     btn.addEventListener("click", function(event){
       for(let b of btns){
         b.classList.add("bg-[#3752FD]")
         b.classList.remove("bg-[#9BA8F8]")
        }
        event.target.classList.remove("bg-[#3752FD]");
        event.target.classList.add("bg-[#9BA8F8]");
      // event.target.classList.remove('border-gray-300');
      const mainNumber = parseInt(document.getElementById("main-number").innerText);
      const headerNumber = parseInt(document.getElementById("header-number").innerText);
       
      const number =event.target.innerText ==="Completed" ? 1 : 1
      document.getElementById("main-number").innerText = mainNumber + number ;

      
   
      if( headerNumber > 0){
           document.getElementById("header-number").innerText = headerNumber - number;
       }

       document.getElementById("comment").classList.remove("hidden")

     })
        detils.push({
        Comment:"asii" ,
        time: 12-12-12

      });  
     
    };
     
     const crateComment = document.getElementById("comment-section");
     const div = document.createElement("div");
     div.innerHTML=`
     <div class="p-2 rounded-lg   bg-red-200">Debug using Chrome DevTools, check for overlapping elements, and ensure onClick works properly
and ensure onClick works properly <span class="text-sm">21 March 2025 </span>  </div>
     
     `
     //  <div class="m-2 rounded-lg   bg-red-200">${detils.time}</div>
     
     crateComment.appendChild(div);
     
     

document.getElementById('clear-history').addEventListener("click" ,  function(){
   document.getElementById("comment").classList.add("hidden")
});



document.getElementById("texts-btn").addEventListener("click" , function(){
  window.location.href = "./text.html"
  console.log("back btn")
});



