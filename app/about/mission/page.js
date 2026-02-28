import Button from "@/app/components/Button";
import Image from "next/image";
import React from "react";
import img from "@/public/images/img.svg";

export default function Mission() {
  return (
    <main className="mt-10">
      <div>This is mission page.</div>

      <div className="w-50">
        <Image src={img} alt="Image" />
      </div>

      <Button />
    </main>
  );
}
