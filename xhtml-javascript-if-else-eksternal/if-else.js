var iAge;
var sMF;

iAge = prompt("Please enter your age in years", 0);
sMF  = prompt("Are you a (M)ale of (F)emale?", "M");

if (iAge > 20) {
    if (sMF == "M") {
        alert("You are male over 20 years of age");
    }else{
        alert("you are female over 20 years of age");
    }
}else{
    if(sMF == "M"){
        alert("you are a male under the age of 21");
    } else {
        alert("you are a female under the age of 21");
    }
}