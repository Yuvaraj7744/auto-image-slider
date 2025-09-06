let slidepositon=0;
let sliders=document.querySelectorAll(".one");
let totalslider=sliders.length;
let previous=document.getElementById('previous');
let next =document.getElementById("next");

previous.addEventListener("click",function(){
previousSlide();
});
next.addEventListener("click",function(){
    nextSlide();
});
function updateposition(){
    sliders.forEach(slide=>{
        slide.classList.remove('active');
        slide.classList.add("hidden");
    });
    sliders[slidepositon].classList.add("active");


     dots.forEach(dot=>{
        dot.classList.remove('dot-active');
        
    });
         dots[slidepositon].classList.add("dot-active");

    
}




function previousSlide(){
    if(slidepositon==0){
        slidepositon=totalslider-1;
    }else{
    slidepositon--;
    }
    updateposition();
    

}
function nextSlide(){
    if(slidepositon==totalslider-1){
        slidepositon=0;
    }else{
    slidepositon++;
    }
    updateposition();
}
let container=document.querySelector(".dots");
sliders.forEach(slide=>{
    let dot=document.createElement("div");
    dot.classList.add('dot');
    container.appendChild(dot);
});


const dots=document.querySelectorAll(".dot");
dots[slidepositon].classList.add("dot-active");


dots.forEach((dot,index)=>{
    dot.addEventListener("click",function(){
        slidepositon=index;
        updateposition();
    })
})
setInterval(()=>{
    if(slidepositon==totalslider-1){
        slidepositon=0;
    }else{
        slidepositon++;
    }
    updateposition();
},5000)