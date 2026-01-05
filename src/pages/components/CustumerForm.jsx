import { useState } from "react";

export default function CustomerForm() {
  const [id, setID] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [image, setImage] = useState(null);
  console.log("name test", name);
  console.log("id:", id);
  console.log("address:", address);
  console.log("mobile:", mobile);
  console.log("image:", image);
  const handleChange = (e) => {
    const { name, value } = e.target;
    //console.log("next:", name, "value:", value);

    if (name === "name") {
      setName(value);
    } else if (name === "id") {
      setID(value);
    } else if (name === "address") {
      setAddress(value);
    } else if (name === "mobile") {
      setMobile(value);
    } else if (name === "image") {
      const file = e.target.files[0];
      setImage(file);
    }
  };
  //console.log("Masage", form);
  return (
    <div className="bg-red-50">
      <h1>Customer</h1>
      <form className="flex flex-col gap-5">
        <label for="id">Customer ID</label>
        <input
          onChange={handleChange}
          className="bg-gray-50 rounded-xl"
          type="text"
          id="id"
          name="id"
        />
        <label for="name">Customer Name</label>
        <input
          onChange={handleChange}
          className="bg-gray-50 rounded-xl"
          type="text"
          id="name"
          name="name"
        />
        <label for="address">Address </label>
        <input
          onChange={handleChange}
          className="bg-gray-50 rounded-xl"
          type="text"
          id="address"
          name="address"
        />
        <label for="mobile">Mobile</label>
        <input
          onChange={handleChange}
          className="bg-gray-50 rounded-xl"
          type="tel"
          id="mobile"
          name="mobile"
        />
        <label for="image">Customer image</label>
        <input
          onChange={handleChange}
          className="bg-gray-50 rounded-xl"
          type="file"
          id="image"
          name="image"
        />

        <button className="bg-blue-900 rounded-xl text-white" type="submit">
          Add Customer
        </button>
      </form>
    </div>
  );
}
