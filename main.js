    const main = document.getElementById("maincontent");
    const btnMyDay = document.getElementById("btnMyDay");

    btnMyDay.addEventListener("click", () => {
      main2.style.display = "none";
      main3.style.display = "none";
       main4.style.display = "none";
       if(main.style.display == "block") main.style.display = "none";
       else main.style.display = "block";
      
    });
    const main2 = document.getElementById("maincontent2");
    const btnimp = document.getElementById("btnimp");

    btnimp.addEventListener("click", () => {
      main.style.display = "none";
      main3.style.display = "none";
       main4.style.display = "none";
       if(main2.style.display == "block") main2.style.display = "none";
       else main2.style.display = "block";
      
    });
    const main3 = document.getElementById("maincontent3");
    const btnpl = document.getElementById("btnpl");

    btnpl.addEventListener("click", () => {
      main2.style.display = "none";
      main.style.display = "none";
       main4.style.display = "none";
       if(main3.style.display == "block") main3.style.display = "none";
       else main3.style.display = "block";
    });
    const main4 = document.getElementById("maincontent4");
    const btnts = document.getElementById("btnts");

    btnts.addEventListener("click", () => {
      main3.style.display = "none";
      main2.style.display = "none";
      main.style.display = "none";
      if(main4.style.display == "block") main4.style.display = "none";
       else main4.style.display = "block";
    });
  const main5 = document.getElementById("op8"); 
const main6 = document.getElementById("ob9"); 
const aaa1 = document.getElementById("aaa1"); 

aaa1.addEventListener("click", () => {
    main5.style.display = "block";  
    main6.style.display = "block";   
});
  const main7 = document.getElementById("op8"); 
const main8 = document.getElementById("ob9"); 
const bbb1 = document.getElementById("bbb1"); 

bbb1.addEventListener("click", () => {
    main7.style.display = "block";   
    main8.style.display = "none";   
});
  const main9 = document.getElementById("op8"); 
const main10 = document.getElementById("ob9"); 
const ccc1 = document.getElementById("ccc1"); 

ccc1.addEventListener("click", () => {
    main9.style.display = "none";   
    main10.style.display = "block";   
});
