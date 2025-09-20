window.addEventListener('DOMContentLoaded', () => {
    const query = window.location.search.substring(1);
    const username = decodeURIComponent(query);
    const userHeading = document.getElementById('username');
    const cap = username.slice(0,1);
    const caprest = username.slice(1);
    const cap_name = cap.toUpperCase()
    userHeading.textContent = 'Hello ' + cap_name + caprest;


    async function make() {
        const res = await fetch (username + '.json', {
            method: 'get',
            headers: {
                'Content-Type': 'Application/json',
                'Authorization': 'Bearer'
            }
        });
        const data = await res.json();
        const data_final = data[0];


        const reg_no = document.getElementById('reg_no');
        reg_no.innerHTML = data_final.regno
    };
    make();
})