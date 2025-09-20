let submit_button = document.getElementById('submit_button');
submit_button.addEventListener('click', event =>{
    event.preventDefault();
    let username = document.getElementById('username').value;
    let email = document.getElementById('email').value;
    let password = document.getElementById('password').value;
    let error_message = document.getElementById('error_message')
    async function get_data() {
        const res = await fetch('./' + username + '.json', {
            method:'get',
            headers:{
                'Content-Type':'application/json',
                'Authorization':'Bearer'
            }
        })
        const data = await res.json();
        const user_name = data[0].username;
        const pass_word = data[0].password;
        const em_ail = data[0].email;

        if (username != user_name || password != pass_word || email != em_ail) {
            error_message.innerHTML = 'Your credentials are not correct'
        }else{
            error_message.style.color = 'green';
            error_message.innerHTML = 'Access allowed!';
            window.location.href = 'dashboard.html?' + user_name;
        }
    }
    get_data();
})