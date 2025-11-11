import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h2 className="font-bold mb-5">Fin us on</h2>
      <div>
        <div className="join join-vertical w-full">
          <button className="justify-start bg-base-100 btn join-item">
            <FaFacebook></FaFacebook> Facebook
          </button>
          <button className="justify-start bg-base-100 btn join-item">
            <FaInstagram></FaInstagram> Instagram
          </button>
          <button className="justify-start bg-base-100 btn join-item">
            <FaTwitter></FaTwitter> Twitter
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
