
const allcell=document.querySelectorAll('[data-cell]');
let circleTurn;
const myarray=[];
let matrix=[];
allcell.forEach(element => {
   element.addEventListener('click',handelclick)
});

function handelclick(e){
   console.log(e.target)
   if(circleTurn){  
   e.target.classList.add('circle');
   swipTurn()
   myarray.push('O');
   }else{
   e.target.classList.add('x')
   swipTurn();
   myarray.push('X');
   }
   array2matix(matrix,myarray)
}

function swipTurn(){
 circleTurn =!circleTurn 
}

// function chekWin(){
// for(let i=0;i<8;i++){
//    if(T[i])
// }
// }

function array2matix(matrix,array){

   while(arr.length>0){
      matrix.push(array.slice(0,3))
   }
   console.log(matrix)
}