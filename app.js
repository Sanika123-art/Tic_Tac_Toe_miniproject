let boxes=document.querySelectorAll(".box");
let msg=document.querySelector(".na01");
let reset=document.querySelector(".but1");
let newbut=document.querySelector(".but");

let trun0=true;
const arr=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [0,3,6],
    [1,4,7],
    [2,5,8]
  ];  

  const reset1=()=>
  {
    trun0=true;
    enable1();

  }
 boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box is clicked");
        if(trun0)
        {
            box.innerText="o";
           trun0=false;

        }
        else
        {
            box.innerText="X";
            trun0=true;

        }
        box.disabled=true;
        checkwinner();
    });
    }); 
const checkwinner=()=>{
    for(let pattern of arr )
    {
        let po1=boxes[pattern[0]].innerText;
        let po2=boxes[pattern[1]].innerText;
        let po3=boxes[pattern[2]].innerText;
       

    if(po1!="" && po2!="" && po3!="")
    {
        if(po1===po2 && po2==po3)
        {
            console.log("winner",po1);
            showwinn(po1);
        }
    }
}
};
const showwinn=(winner)=>{
msg.innerText=`Congratulation!! winner is ${winner}`;
disablebu();
}

const disablebu=()=>
{
    for(let box of boxes)
    {
        box.disabled=true;
    }
}
const enable1=()=>
{
    for(let box of boxes)
    {
        box.disabled=false;
        box.innerText="";
    }
}
newbut.addEventListener("click",reset1);
reset.addEventListener("click",reset1);
