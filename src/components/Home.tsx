import Sidebar from "../components/Sidebar";
import MainSlider from "../components/MainSlider";
import ProductTabs from "../components/ProductTabs";
import SpecialOffers from "./SpecialOffers";
import StoreReviews from "./StoreReviews"; // 1. Täze komponenti import edýäris

function Home() {
    return (
        <div className="container mx-auto mt-5">
            {/* Esasy Flex Konteýner */}
            <div className="flex flex-row gap-6">

                {/* 1. ÇEP TARAP (Kategoriýalar + Teswirler) */}
                <div className="-mt-5 flex flex-col gap-4"> 
                    <Sidebar />
                    <StoreReviews /> {/* 2. Bu ýere goşuldy, Sidebar-yň aşagynda durar */}
                </div>

                {/* 2. SAG TARAP (Slider-lar şu ýerde aşakly-ýokarly durmaly) */}
                <div className="w-3/4 flex flex-col gap-6">
                    <MainSlider />    {/* Uly banner */}
                    <SpecialOffers /> {/* Indi bu ýerde 4 harytly slider bolar */}
                </div>

            </div>

            {/* Aşaky Haryt Bölümleri */}
            <section className="mt-10">
                <ProductTabs />
            </section>
        </div>
    );
}

export default Home;