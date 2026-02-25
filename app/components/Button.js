"use client";

import React from "react";

function Button() {
  return (
    <div className="mt-10">
      <button
        onClick={() => console.log("clicked btn!!!")}
        className="px-4 py-2 bg-green-500 text-white rounded"
      >
        Click Here
      </button>
    </div>
  );
}

export default Button;
