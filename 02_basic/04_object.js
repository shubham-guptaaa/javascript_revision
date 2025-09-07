// const user = new Object()
//It is a singlton object

const user = {} //non-singlton object

user.id = "123"
user.name = "Shuv"
user.isLoggedIn = false

// console.log(user);


//nested object
const regularUser = {
    email: "some@xcv.com",
    fullName:{
        userFullName:{
            firstName: "Shubham",
            lastName: "Gupta"
        }
    }
}
