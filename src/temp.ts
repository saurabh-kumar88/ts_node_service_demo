interface users {
    id: number,
    username: string,
    isActive: boolean
}

interface Admin extends users {
    designation: string
}

let data: Admin[] = [
    {
    id: 123,
    username :"foo",
    isActive: true,
    designation: "admin"
},
{
    id: 124,
    username :"bar",
    isActive: true,
    designation: "Non-admin"
},
{
    id: 125,
    username :"alpha",
    isActive: false,
    designation: "admin"
}]


// data[0] = { ...data[0], username: "saurabh_kumar"}
// if index is unknow

// delete
// splice(index, 1)
// .filter()    

// data.splice(0, 1)

data = data.filter(u => u.id !== 125)
console.log(data)
