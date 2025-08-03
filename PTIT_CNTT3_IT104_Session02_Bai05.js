const phoneBook = [];

const addContact = (name, phone, email) => {
    const contact = {
        name,
        phone,
        email
    };
    phoneBook.push(contact);
    return `Đã thêm liên hệ: ${name}`;
};


const displayContact = () => {
    if (phoneBook.length === 0) {
        console.log("Danh bạ rỗng.");
        return;
    }
    console.log("Danh bạ liên hệ:");
    phoneBook.forEach((contact, index) => {
        console.log(`\nLiên hệ ${index + 1}:`);
        console.log(`Tên: ${contact.name}`);
        console.log(`SĐT: ${contact.phone}`);
        console.log(`Email: ${contact.email}`);
    });
}

addContact("An", "0123456789", "an@example.com");
addContact("Bình", "0987654321", "binh@example.com");
displayContact();
