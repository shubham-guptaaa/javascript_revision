// Immediately Invoked Function Expression

// Why we use iffi => we use iffi to prevent it from global scope pollution in the code 

// syntax ()()
(
    function db(){

        // named IIFI

        console.log(`DB Connected`);
    }
)();

(
    // Simple IIFI

    () => {

        console.log(`DB Connected Two`);
    }
) ();
(
    (name) => {
        console.log(`DB Connected Three ${name}`);
    }
) ("Shubham");

