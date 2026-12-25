//// A - Assignment

function launchbrowser(browsername) {
    if (browsername === "chrome") {
        console.log("chrome browser launched");

    }
    else {
        console.log("Other browser launched");

    }

}
launchbrowser("chrome");
launchbrowser("safari");


/// B-Assignment

function runtests(testtype) {
    
    switch (testtype) {
        case "smoke":
            console.log("smoke Testing");
            break;
        case "sanity":
            console.log("sanity Testing");
            break;
        case "regression":
            console.log("regression Testing");
            break;

        default:
            console.log("smoke Testing");
            
            break;
    }

}

runtests("smoke")
runtests("sanity")
runtests("regression")
runtests("invalid")
