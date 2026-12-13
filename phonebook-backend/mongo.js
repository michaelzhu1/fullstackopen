const mongoose = require("mongoose");

if (process.argv.length < 3) {
  console.log("give password as argument");
  process.exit(1);
}

const password = process.argv[2];
const newName = process.argv[3];
const newNumber = process.argv[4];

const url = `mongodb+srv://fullstack:${password}@cluster0.caknbf3.mongodb.net/`;

mongoose.set("strictQuery", false);

mongoose.connect(url, { family: 4 });

const contactSchema = new mongoose.Schema({
  name: String,
  number: String,
});

const Contact = mongoose.model("Contact", contactSchema);

if (newName && newNumber) {
  const contact = new Contact({
    name: newName,
    number: newNumber,
  });

  contact.save().then((result) => {
    console.log(`added ${newName} number ${newNumber} to phonebook`);
    mongoose.connection.close();
  });
} else {
  console.log("phonebook:");
  Contact.find({}).then((result) => {
    result.forEach((contact) => {
      console.log(contact.name + " " + contact.number);
    });
    mongoose.connection.close();
  });
}
