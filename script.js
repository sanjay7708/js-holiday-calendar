const apiURL='https://calendar-api-d7a8.onrender.com/v1/holidays?country=IN&year=2027'
const container=document.querySelector('.container')
async function getHolidays(){
    try{
        const response=await fetch(apiURL);
        const res=await response.json()
        displayData(res.data)
    }
    catch(err){
        console.log(err)
    }
}



function displayData(arr){
    arr.forEach(element => {
        const card=document.createElement('div')
        card.classList.add('card')
        card.innerHTML=`
            <h3>${element.name}</h3>
            <p>${element.date}</p>
        `
        container.appendChild(card)
    });
}

getHolidays()