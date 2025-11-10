import logo from "../../../public/photos/logo.png";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <>
      <div className=" backgraound w-full h-screen flex justify-center items-center text-white">
        <div className="w-[600px] h-[700px] bg-[#000000a1] flex flex-col items-center p-10 ">
          <div className="logo mb-10">
            <Image src={logo} alt="logo" className="" />
          </div>

          <form action="">

            <div className="user-email w-full ">
              <p>Username or Email Address</p>
              <input className=" border border-white focus:outline-none w-full h-[50px] pl-5 my-5 rounded-xl " type="email" placeholder="Enter email" />
            </div>

            <div className="password ">
              <p>Password</p>
              <input className=" border border-white focus:outline-none w-full h-[50px] pl-5 my-5 rounded-xl " type="Password" placeholder="Password" />
            </div>

            <button className=" w-full h-[50px] bg-[#e50914] rounded-xl my-5 ">Login</button>

            <p>
              If You are new?{" "}
              <Link className="" href={"/registers"}>
                Sign Up
              </Link>{" "}
            </p>

            <div className="w-full flex items-center gap-2 my-5">
              <div className="line-left w-full h-[2px] bg-[#47474786] "></div>

              <p>OR</p>

              <div className="line-right w-full h-[2px] bg-[#47474786] "></div>
            </div>

            <p>No apps configured. Please contact your administrator.</p>

          </form>

        </div>

      </div>
    </>
  );
};

export default page;
