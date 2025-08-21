let input=document.querySelector('input');
let btn=document.querySelector('button');
let list=document.querySelector('#list');
// btn press kark esearhc krna
btn.addEventListener('click',function(){
    let searchText=input.value;
    let data=fetch(searchText);
    input.value='';
})
function fetch(searchText){
    axios.get(`https://api.tvmaze.com/search/shows?q=${searchText}`)
    .then(function(response){
        // console.log(response);
        manuplateDom(response.data);
    })

}

function manuplateDom(datas){//data ke andar hai array
    while(list.firstChild){
        list.firstChild.remove();
    }
    for(let data of datas){
        let figure=document.createElement('figure');
        if(data.show.image){
            figure.innerHTML=`
            <img src=${data.show.image.medium}>
            <h2>
            ${data.show.name}


            </h2>
            `
            list.appendChild(figure);
        }


        

    }

}





