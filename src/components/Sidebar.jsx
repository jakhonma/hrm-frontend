import { Link } from "react-router-dom";
import { PiBankThin } from "react-icons/pi";
import { PiCalendarCheckThin } from "react-icons/pi";
import { PiNetworkThin } from "react-icons/pi";
import { PiScrollThin } from "react-icons/pi";
import { PiGearSixThin } from "react-icons/pi";

import { useState } from "react";


function Sidebar() {
  const [openMenu, setOpenMenu] = useState(null);

  const handleMenuClick = (menu) => {
    if (menu === "bulim") {
      setOpenMenu(null); // Drawer yopiladi
    } else {
      setOpenMenu(openMenu === menu ? null : menu); // Toggle drawer
    }
  };

  const menuClass = (menu) =>
  `w-full flex items-center gap-2 hover:bg-gray-100 ${
    openMenu === menu ? "bg-[#e1e5e9]" : ""
  }`;


  return (
    <div className="relative flex">
      {/* Sidebar */}
      <aside className="w-36 bg-white shadow-2xl flex flex-col z-20">
        <nav className="flex-1 space-y-0 text-gray-700 ">
          {/* <Link to="/organization" onClick={() => handleMenuClick("tashkilot")} className="flex items-center gap-2 rounded hover:bg-grare-200">
             <div className="w-full py-4">
                 <PiBuildingOfficeThin size={35} className="items-center mx-auto" />
                 <div className="text-center">Tashkilotlar</div>
             </div>
           </Link> */}
           <Link to={'/department'} onClick={() => handleMenuClick("bulim")} className="flex items-center gap-2 rounded hover:bg-grare-200">
             <div className="w-full py-4 mt-2">
                 <PiNetworkThin size={35} className="items-center mx-auto font-medium" />
                 <div className="text-center">Bo'limlar</div>
             </div>
           </Link>

          {/* Davomat */}
          <div onClick={() => handleMenuClick("attendance")} className={menuClass("attendance")}>
            <div className="w-full py-4 border-t">
              <PiCalendarCheckThin size={35} className="mx-auto" />
              <div className="text-center">Davomatlar</div>
            </div>
          </div>

          {/* Moliya */}
          <button onClick={() => handleMenuClick("finance")} className={menuClass("finance")}>
            <div className="w-full py-3 border-t">
              <PiBankThin size={38} className="mx-auto" />
              <div className="text-center">Moliya</div>
            </div>
          </button>

          {/* Hisobotlar */}
          <button onClick={() => handleMenuClick("reports")} className={menuClass("reports")}>
            <div className="w-full border-t py-3">
              <PiScrollThin size={35} className="mx-auto" />
              <div className="text-center">Hisobotlar</div>
            </div>
          </button>

          {/* Sozlamalar */}
          <button onClick={() => handleMenuClick("settings")} className={menuClass("settings")}>
            <div className="w-full border-t py-3">
              <PiGearSixThin size={38} className="mx-auto" />
              <div className="text-center">Sozlamalar</div>
            </div>
          </button>
        </nav>
      </aside>

      {/* O‘ng tomondan chiqadigan box */}
      {openMenu && (
        <div className="absolute left-36 top-0 h-full w-60 bg-white border-l border-gray-100 p-4 shadow-[4px_0_6px_-1px_rgba(0,0,0,0.1),2px_0_4px_-2px_rgba(0,0,0,0.1)] z-30 animate-slideIn">
          {openMenu === "attendance" && (
            <div className="space-y-2 text-gray-800">
              <h2 className="font-semibold text-2xl text-gray-600 pb-2">Davomat</h2>
              <Link to="/" className="block hover:text-blue-600 mt-1">
                Roadmap
              </Link>
              <Link to="/" className="block hover:text-blue-600">
                Konversiya hisoboti
              </Link>
              <Link to="/" className="block hover:text-blue-600">
                SMS jurnali
              </Link>
              <Link to="/" className="block hover:text-blue-600">
                Jurnallar
              </Link>
            </div>
          )}

          {openMenu === "finance" && (
            <div className="space-y-2 text-gray-800">
              <h2 className="font-semibold">Moliya</h2>
              <Link to="/" className="block hover:text-blue-600">
                Daromad
              </Link>
              <Link to="/" className="block hover:text-blue-600">
                Xarajatlar
              </Link>
              <Link to="/" className="block hover:text-blue-600">
                Hisobot
              </Link>
            </div>
          )}

          {openMenu === "reports" && (
            <div className="space-y-2 text-gray-800">
              <h2 className="font-semibold">Hisobotlar</h2>
              <Link to="/" className="block hover:text-blue-600">
                Konversiya hisoboti
              </Link>
              <Link to="/" className="block hover:text-blue-600">
                SMS jurnali
              </Link>
              <Link to="/" className="block hover:text-blue-600">
                Jurnallar
              </Link>
            </div>
          )}

          {openMenu === "settings" && (
            <div className="space-y-2 text-gray-800">
              <h2 className="font-semibold">Sozlamalar</h2>
              <Link to="/" className="block hover:text-blue-600">
                Profil
              </Link>
              <Link to="/" className="block hover:text-blue-600">
                Xavfsizlik
              </Link>
              <Link to="/" className="block hover:text-blue-600">
                Foydalanuvchilar
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Sidebar;




// function Sidebar() {
//     return ( 
//         <aside className="w-36 bg-white shadow-2xl flex flex-col">
       
//         <nav className="flex-1 space-y-2 text-gray-700">
//           <Link to="/organization" className="flex items-center gap-2 rounded hover:bg-grare-200">
//             <div className="w-full py-3 mt-2">
//                 <PiBuildingOfficeThin size={35} className="items-center mx-auto" />
//                 <div className="text-center">Tashkilotlar</div>
//             </div>
//           </Link>
//           <Link to={`/organization/${1}/department`} className="flex items-center gap-2 rounded hover:bg-grare-200">
//             <div className="w-full py-3 mt-2 border-t">
//                 <PiNetworkThin size={35} className="items-center mx-auto font-medium" />
//                 <div className="text-center">Bo'limlar</div>
//             </div>
//           </Link>
//           {/* <Link to="/" className="flex items-center gap-2 rounded hover:bg-grare-200">
//             <div className="w-full border-t-[1px] py-3">
//                 <FaChalkboardTeacher size={35} className="items-center mx-auto" />
//                 <div className="text-center">O'qituvchilar</div>
//             </div>
//           </Link>
//           <Link to="/" className="flex items-center gap-2 rounded hover:bg-grare-200">
//             <div className="w-full border-t-[1px] py-3">
//                 <HiUserGroup size={35} className="items-center mx-auto" />
//                 <div className="text-center">Guruhlar</div>
//             </div>
//           </Link> */}
//           <Link to="/" className="flex items-center gap-2 rounded hover:bg-grare-200">
//             <div className="w-full border-t py-3">
//                 <PiCalendarCheckThin size={35} className="items-center mx-auto" />
//                 <div className="text-center">Davomatlar</div>
//             </div>
//           </Link>
//           <Link to="/" className="flex items-center gap-2 rounded hover:bg-grare-200">
//             <div className="w-full border-t py-3">
//                 <PiBankThin size={38} className="items-center mx-auto" />
//                 <div className="text-center">Moliya</div>
//             </div>
//           </Link>
//           <Link to="/" className="flex items-center gap-2 rounded hover:bg-grare-200">
//             <div className="w-full border-t py-3">
//                 <PiScrollThin size={35} className="items-center mx-auto" />
//                 <div className="text-center">Hisobotlar</div>
//             </div>
//           </Link>
//           <Link to="/" className="flex items-center gap-2 rounded hover:bg-grare-200">
//             <div className="w-full border-t py-3">
//                 <PiGearSixThin size={38} className="items-center mx-auto" />
//                 <div className="text-center">Sozlamalar</div>
//             </div>
//           </Link>
//         </nav>
        
//       </aside>
//     );
// }

// export default Sidebar;