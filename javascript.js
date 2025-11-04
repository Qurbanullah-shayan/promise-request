const url1 = 'https://jsonplaceholder.typicode.com/todos/1';
const url2 = 'https://jsonplaceholder.typicode.com/todos/2';
const url3 = 'https://jsonplaceholder.typicode.com/todos/3';

const getTodoos  = function (url1){
    return new Promise(function(resolve, reject){
        const request = new XMLHttpRequest();
        request.open('GET', url1);
        request.send();
        request.onload = function(){
            if(request.status === 200){
                const data = JSON.parse(request.responseText);
                resolve(data);
            }else{
                reject('not found');
            }
        }
    })
}
getTodoos(url1).then(function(data){
    console.log(data);
    return getTodoos(url2);
}).then(function(data){
    console.log(data);
    return getTodoos(url3);
}).then(function(data){
    console.log(data);
}).catch(function(error){
    cosneol.log(error);
})