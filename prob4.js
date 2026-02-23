const users = [
   { firstName: "Ali", lastName: "Khan" },
   { firstName: "Sara", lastName: "Ahmed" }
 ];
 const updatedUsers=users.map(user => ({
    ...user,
    fullname: `${user.firstName} ${user.lastName}`
 }))
 console.log(updatedUsers);