import React from "react";

export default function Footer() {
  return (
    <footer className="bg-stone-700 text-white text-center py-4 mt-8">
      &copy; {new Date().getFullYear()} Kopi Nusantara. All rights reserved.
    </footer>
  );
}
