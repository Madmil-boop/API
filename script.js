addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('myButton');
    button.addEventListener('click', () => {
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then((r) => {return r.json()})
        .then((j) => {console.log(j)});
    }
    );
});














