import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import CustomerForm from "./components/CustumerForm";
import CustomerList from "./components/CustomerList";
import { useEffect } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const fetchCustomers = async () => {
    const response = await fetch("/api/customer");
    const customers = await response.json();
    console.log("Customers:", customers);
    console.log("Response:", response);
  };
  useEffect(() => {
    fetchCustomers();
  }, []);
  return (
    <div className=" flex">
      <CustomerForm />
      <CustomerList />
    </div>
  );
}
