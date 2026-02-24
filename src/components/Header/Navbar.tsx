import { useTranslation } from "react-i18next";
import Search from "./Search";
import Login from "./Login";
import Notifications from "./Notifications";
import Cart from "./Cart";

function Navbar() {
  const { t } = useTranslation();

  return (
    <div className={"bg-[#232329]"}>
      <div className=" container mx-auto sticky z-10 pb-4 p-1">

        {/* BU BÖLÜM ELEMENTLERI BIR HATARA DÜZÝÄR */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px"
        }}>

          {/* LOGO */}
          <div style={{ flexShrink: 0 }}>
            <a href="/">
              <img
                src="../src/assets/images/image.png"
                alt="logo"
                className="w-80"
              />
            </a>
          </div>

          {/* SEARCH (ORTADA) */}
          <div style={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
            <div style={{ width: "100%", maxWidth: "600px" }}>
              <Search />
            </div>
          </div>
          <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-end",/* Ählisini sag tarapa ýygnar */
            gap: "20px"
          }}>
            <div style={{ display: "inline-flex" }}>
              <Login />
            </div>
            <div style={{ display: "inline-flex" }}>
              <Notifications />
            </div>
            <div style={{ display: "inline-flex" }}>
              <Cart />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;