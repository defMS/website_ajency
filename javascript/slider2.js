var n_video;

var corrente; 

var indietro; 

var avanti; 



function gestoreSucc (){
    try{ 
        corrente++;

    if (corrente>n_video){
      corrente=1;
    }

  for ( var i = n_video; i > 0; i--){
  
      document.querySelector("#video_slider img:nth-child(" + i + ")").style.display = "none";
  }
    document.querySelector("#video_slider img:nth-child(" + corrente +")").style.display = "block";

   }catch(e){
      alert("gestoreSucc" + e)}
}




function gestorePrec (){
    try{

    corrente--;
    if (corrente == 0){
        corrente= n_video;    
}


for ( var i = n_video; i > 0; i--){

    document.querySelector("#video_slider img:nth-child(" + i +")").style.display = "none";
    
    }
    
    document.querySelector("#video_slider img:nth-child(" + corrente +")").style.display = "block";
    

   } catch(e){
       alert("gestorePrec"+ e)}
}


function gestoreLoad(){
 try{  
   corrente=1;
   n_video=11;

   avanti = document.getElementById("avanti");
   indietro = document.getElementById("indietro");
  
   avanti.onclick = gestoreSucc;
   indietro.onclick = gestorePrec;
   
 } catch (e) { 
     alert ("gestoreLoad"+ e);
   }
}

window.onload = gestoreLoad;


