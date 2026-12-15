"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <>
      <div className="w-full max-7xl py-10 flex flex-col items-center">
        <h1 className="font-bold max-w-3xl text-center text-blue-950 text-6xl mt-5 font-sans">
          Enterprise School Management for Multi-Campus Institutions
        </h1>
        <p className="text-center mt-4 text-zinc-500 text-[23px] max-w-3xl">
          A unified student information and campus operations system connecting
          platform executives, principals, registrars, form tutors, students,
          and parents into a single, role-governed platform. Enter as Principal
          Super Admin
        </p>

        <div className="items-center my-3 gap-3 flex">
          <Link href="/auth">
            <Button className="cursor-pointer py-6 px-6 font-bold bg-slate-900 hover:bg-slate-800">
              <span>Get Started</span>
              <ArrowRight />
            </Button>
          </Link>
        </div>

        {/* <SchoolOsPreview/> */}
      </div>
    </>
  );
}
