var nodrums=document.querySelectorAll(".drum").length;
//detecting button press
for(var i=0;i<nodrums;i++)
{
document.querySelectorAll(".drum")[i].addEventListener("click",function()
{
    var buttonInnerHTML=this.innerHTML;
    makesound(buttonInnerHTML);
});
}
//detecting keyword press
document.addEventListener("keypress",function(event)
{
    makesound(event.key);//tells which keyboard was pressed.
});
  function makesound(key)
  {
    switch(key)
    {
        case"w":
        var sound1=new Audio("sounds/tom-1.mp3");
        sound1.play();
        break;

        case"a":
        var sound2=new Audio("sounds/tom-2.mp3");
        sound2.play();
        break;
          
        case"s":
        var sound3=new Audio("sounds/tom-3.mp3");
        sound3.play();
        break;

        case"d":
        var sound4=new Audio("sounds/tom-4.mp3");
        sound4.play();
        break;

        case"j":
        var sound5=new Audio("sounds/snare.mp3");
        sound5.play();
        break;

        case"k":
        var sound6=new Audio("sounds/crash.mp3");
        sound6.play();
        break;

        case"l":
        var sound6=new Audio("sounds/kick-bass.mp3");
        sound6.play();
        break;

        default: console.log();
    }
  }