import Button from "@/app/components/Button";
import Image from "next/image";
import React from "react";
import img from "@/public/images/img.svg";

export default function Mission() {
  return (
    <main className="mt-10">
      <div>This is mission page.</div>

      <Image src={img} alt="Image" />

      <Button />
    </main>
  );
}
