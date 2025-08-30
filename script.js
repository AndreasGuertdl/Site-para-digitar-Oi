let previousKey = false;

function keyListener(event){
    var key = window.event.which; //find the key that was pressed
    console.log("Pressed: " + key);
    //O/o check
    if(key === 79 || key === 111){
        previousKey = true;//capture o/O
    }
    //I/i check
    else if(key === 73 || key === 105){
        if(!previousKey){
            location.reload(true);           
        }   
    }
    else{location.reload(true);}
}