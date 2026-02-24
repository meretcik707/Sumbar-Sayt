import { useTranslation } from "react-i18next"
import Language from "./Language"
import { Link } from "react-router-dom"

function Top() {
    const {t} = useTranslation()
  return (
   <div className={"bg-[#232329]"}>
      <div className="container mx-auto flex items-center justify-between -m-2  text-gray-300">
        <div className="flex ">
          {t("contact")}
        </div>
        <div className="text-sm">
            <Link className="mr-9 " to="/about">{t("about")}</Link>
            <a className="mr-9 " href="/service">{t("service")}</a>
            <a className="mr-9 " href="/guarantee">{t("guarantee")}</a>
            <a className="mr-9 " href="/123">{t("delivery")}</a>
            <a className="mr-9 " href="/123">{t("reviews")}</a>
            <a className="mr-9 " href="/123">{t("report")}</a>
            <a className="mr-9 " href="/123">{t("more")}</a>
          
        </div>
        <div>
            <Language />
        </div>
       
          
        </div>
      </div>
  )
}

export default Top
