import { Link } from "react-router-dom";
import { PiHeadsetThin } from "react-icons/pi";
import { PiFileTextThin } from "react-icons/pi";


function Helper() {
    return ( 
        <div className="py-4 text-gray-500 space-y-1 w-full border-t ml-5 mt-6 flex justify-between items-center">
          <div className=" flex items-center justify-start gap-6">
            <Link to="/" className="rounded hover:bg-grare-200">
              <div className="w-full py-1 flex gap-1 items-center">
                  <PiHeadsetThin size={21} className="" />
                  <div className="text-[15px]">Texnik yordam</div>
              </div>
            </Link>
            <Link to="/" className="rounded hover:bg-grare-200">
              <div className="w-full py-1 flex gap-[2px] items-center">
                  <PiFileTextThin size={22} className="" />
                  <div className="text-[15px]">Hujjatlar</div>
              </div>
            </Link>
          </div>
          <div className="mr-5">
            <h1 className="text-xl text-gray-500 font-bold">HRM System</h1>
          </div>
        </div>
    );
}

export default Helper;