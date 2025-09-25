async function addtoCart(plantId) {
    var res = await fetch("/user/addtocart",
        {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify
            ({
                plantId:plantId
            })
        });
    res = await res.json();
    // console.log(res);
    if(res.login===false)
    {
        window.location.href='/user/login'
    }
    if (res.error) {

        Qual.errordb("Error", res.message);

    } else {

        Qual.successdb("Success", res.message);
    }
}