$(document).ready(function () {
    $("#regForm").submit(function (e) {
        e.preventDefault();

        let name = $("#name").val();
        let phone = $("#phone").val();
        let email = $("#email").val();
        let gender = $("#gender").val();
        let address = $("#address").val();

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Phone number must be exactly 10 digits!");
            return;
        }

        window.location.href =
            `success.html?name=${encodeURIComponent(name)}&phone=${encodeURIComponent(phone)}&email=${encodeURIComponent(email)}&gender=${encodeURIComponent(gender)}&address=${encodeURIComponent(address)}`;
    });
});
