"use client";

import Link from "next/link";
import Footer from '@/components/footer';
import Header from '@/components/header';
import Homepage from "@/components/homepage";
import Login from'@/components/login';

export default function Home() {
  return (
    <>
      <Header/>
      <Homepage/>
      <Footer/>
      <Login/>
    </>
  );
}