$(document).ready(function(){
    let click=0;
    let log=$('.login');
    $("#cart").hide();
    $(".n1 .btn.btn-light").on("click", function(){
        if(click==0){

            window.scrollTo(0, 0);

        $(".main").removeClass("col-12");
        $(".main").addClass("col-9");
        $("#cart").show();
        click=1;
    }
        else{
            let s=document.getElementById("cart");

            $(".main").removeClass("col-9");
        $(".main").addClass("col-12");
        $("#cart").hide();
        click=0;
        }
    });
    $("#saveLogin").on("click", function() {
    let name = $(".username").val().trim();
    let phone = $(".userPhone").val().trim();

    if(name === "" || phone === "") {
        alert("Please enter both username and phone number");
        return;}
    
    const modalEl = document.getElementById('exampleModalLong');
    const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
    modal.hide();

    $(".login1").html(`<p style="padding-top:2px">${name} | ${phone}</p>`);
});

   
});
