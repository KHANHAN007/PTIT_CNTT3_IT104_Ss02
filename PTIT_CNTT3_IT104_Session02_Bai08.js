const user = {
    name: "John",
    age: 25,
    location: {
        city: "Hanoi",
        country: "Vietnam"
    },
    contact: {
        email: "join@example.com",
        phone: "0123456789"
    },
    job: {
        title: "Developer",
        company: "Tech Company"
    }
}

const displayUserInfo = (user) => {
    const {
        name,
        age,
        location: { city, country } = {},
        contact: { email = "unknown", phone = "unknown" } = {},
        job: { title = "unknown", company = "unknown" } = {}
    } = user;
    return `${name} is ${age} years old, lives in ${city}, ${country}, works as ${title} at ${company}, and can be contacted via ${email} or ${phone}.`;
}

console.log(displayUserInfo({ name: "Anna", age: 30, location: { city: "Da Nang", country: "Vietnam" } }));
console.log(displayUserInfo({ name: "John", age: 25, location: { city: "Hanoi", country: "Vietnam" }, contact: { email: "john@example.com", phone: "0123456789" }, job: { title: "Developer", company: "Tech Corp" } }));

