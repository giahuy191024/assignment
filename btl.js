const form =document.getElementById("registeredform");
form.addEventListener('submit',function (event){
    event.preventDefault();
    console.log('form submitted');
    const username=document.getElementById("username").value.trim();
    const email=document.getElementById("email").value.trim();
    const phone=document.getElementById("phone").value.trim();
    const comment=document.getElementById("comment").value.trim();
    console.log(username, email, phone, comment);
    const gender=document.querySelector("input[name='gender']:checked");
    let isValid=true;
    const checkbox=document.querySelectorAll("input[name='hobbies']:checked");
    let hobbies=[];
    checkbox.forEach(function (item){
        hobbies.push(item.value);
    })
    //error
    let username_error=document.getElementById("username-error");
    let email_error=document.getElementById("email-error");
    let phone_error=document.getElementById("phone-error");
    let gender_error=document.getElementById("gender-error");
    username_error.innerText="";
    email_error.innerText="";
    phone_error.innerText="";
    gender_error.innerText="";
    //Ho va ten
    if (username === ""){
        username_error.innerText="Vui Long Nhap Ho Ten";
        isValid=false;
    }else if(!username.length > 50){
        username_error.innerText="Ho Ten Toi Da 50 Ky Tu";
        isValid=false;
    }
    //email
    let emaildinhdang=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === ""){
        email_error.innerText="Vui Long Nhap Email";
        isValid=false;
    }
    else if (!emaildinhdang.test(email)){
        email_error.innerText="Email khong dung dinh dang";
        isValid=false;
    }
    //phone
    if (phone === ""){
        phone_error.innerText="Vui Long Nhap Phone";
        isValid=false;
    }
    if (!gender){
        gender_error.innerText="Vui Long Nhap Gender";
        isValid=false;
    }
    console.log(hobbies);
    if (isValid){
        document.getElementById('container').style.display='none';
        document.getElementById('result').innerHTML=`
    <h2>Thong tin da nhap </h2>
    <form class="form-box" id="registeredform">
        <div class="form-group">
            Ho Va Ten : ${username}
        </div>
        <div class="form-group">
            Email : ${email}
        </div>
        <div class="form-group">
            Phone : ${phone}
        </div>
        <div class="form-group">
            <label>Gioi Tinh :</label>
            ${gender.value}
        </div>
        <div class="form-group">
            <label>So Thich :</label>
            ${hobbies}
        </div>
        <div class="form-group">
       <label>Gioi thieu ban than :</label>
            ${comment}
        </div>
    </form>
    `;
        document.getElementById('footer').innerHTML=`<div class="footer-content">
    <p><strong>Ho va Ten :</strong> ${username}</p>
    <p><strong>Email :</strong>${email}</p>
    <p><strong>Lop :</strong>T2512E</p>
</div>`;
    }
})
