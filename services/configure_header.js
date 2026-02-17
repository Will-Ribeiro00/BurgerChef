const spanHour = document.getElementById("date-span");

function checkoutRestaurantOpen(){
    const data = new Date();
    const hora = data.getHours();
    return hora >= 18 && hora <= 23;
}

function updateRestaurantStatus(){
    const isOpen = checkoutRestaurantOpen();

    if(isOpen){
        spanHour.classList.remove("bg-red-500");
        spanHour.classList.add("bg-green-500");
    }else{
        spanHour.classList.remove("bg-green-500");
        spanHour.classList.add("bg-red-500");
    }
}

updateRestaurantStatus();

setInterval(updateRestaurantStatus, 60000);
