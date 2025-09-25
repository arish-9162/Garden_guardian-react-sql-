async function checkuser()
{

    var res=await fetch('/user/token');
    res=await res.json();
    var html=``;
    if(res.error)
    {
        html+=`<li><a href="">User</a>
                                    <ul class="submenu tp-submenu">
                                        <li><a href="/user/login">Login</a></li>
                                        <li><a href="/user/signup">SignUp</a></li>
                                    </ul></li>`

    }
    else {
        html+=`<li><a href="/user/dashboard">My Account</a></li>`;
    }
    document.getElementById('IsLogin').innerHTML=html;
}