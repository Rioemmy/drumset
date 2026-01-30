
let data = document.querySelectorAll("img") ;


data.forEach ( (event) => {

    event.addEventListener('click', function () {
    let input = this.dataset.value ;
    play(input) 
  
})
})


// the key press function
document.addEventListener('keydown', (event) => { 
let input = event.key ;
play(input)
})


// the audio function
function play(input) {
    switch (input) {
        case "a" :

        const audio = new Audio('./audio/hi-hats.mp3') ;

            audio.play();
    
            break;

        case "d" :
                 let audio2 = new Audio('./audio/tom1.mp3') ;

            audio2.play();
            break;

         case "g": 
                let audio3 = new Audio('./audio/tom2.mp3') ;

            audio3.play();
            break;

         case  "j":
                let audio4 = new Audio('./audio/ride.mp3') ;

            audio4.play();
            break;

         case "l": 
                let audio5 = new Audio('./audio/snare.mp3') ;

            audio5.play();
            break;
        
         case "c": 
                let audio6 = new Audio('./audio/bass.mp3') ;

            audio6.play();
            break;
        
         case  "m":
                let audio7 = new Audio('./audio/floor-tom.mp3') ;

            audio7.play();
            break;
    
        default:
            window,alert ("click the right keys, take a look at the keys on the drumset!") ;
            window.location.reload() ;
            break;
    }
}