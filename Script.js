let rock=document.querySelector("#image1");
let uservalue=document.querySelector("#you-value");
let compvalue=document.querySelector("#comp-value");
let user=0;
let computer=0;
let message=document.querySelector("#msg");
rock.addEventListener("click",()=>{
    let val=Math.floor(Math.random()*3);
    if(val==0){
        message.innerText="You Chosses Rock and computer can also chosses Rock!Game Was Drawn";
        message.style.backgroundColor="#252424ff";
        message.style.color="white";
    }
    else if(val==1){
        message.innerText="Paper beats Rock!Computer Won";
        computer++;
        compvalue.innerText=computer;
        message.style.backgroundColor="red";
        message.style.color="White";
    }
    else{
        message.innerText="Rock beats Scissors!You Won";
        user++;
        uservalue.innerText=user;
        message.style.backgroundColor="#33e733ff";
        message.style.color="black";
    }
})
let Paper=document.querySelector("#image2");
Paper.addEventListener("click",()=>{
    let val=Math.floor(Math.random()*3);
    if(val==0){
        message.innerText="Paper beats Rock!You Won";
        message.style.backgroundColor="#33e733ff";
        message.style.color="black";
        user++;
        uservalue.innerText=user;
    }
    else if(val==1){
        message.innerText="You chosses Paper and computer chosses paper!Game was Drawn";
        message.style.backgroundColor="#252424ff";
        message.style.color="White";
    }
    else{
        message.innerText="Scissors beats Paper!Computer Won";
        computer++;
        compvalue.innerText=computer;
        message.style.backgroundColor="red";
        message.style.color="White";
    }
})
let scissors=document.querySelector("#image3");
scissors.addEventListener("click",()=>{
    let val=Math.floor(Math.random()*3);
    if(val==0){
        message.innerText="Rock beats Scissor!computer won";
        message.style.backgroundColor="red";
        message.style.color="white";
        computer++;
        compvalue.innerText=computer;
    }
    else if(val==1){
        message.innerText="Scissor beats paper!You won";
        message.style.backgroundColor="#33e733ff";
        message.style.color="Black";
        user++;
        uservalue.innerText=user;
    }
    else{
        message.innerText="You Chosses Scissor and Computer chosses Scissor!Game was drawn";
        message.style.backgroundColor="#252424ff";
        message.style.color="White";
    }
})