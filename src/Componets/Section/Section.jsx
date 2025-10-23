import BestSellers from "./BestSellers"
import DealOfTheWeek from "./DealOfTheWeek"
import LatestBlogs from "./LatestBlogs"
import MainSlider from "./MainSlider"
import NewArrivals from "./NewArrivals"
import SubSlider from "./SubSlideer"

function Section() {

    return (
        <>


            <MainSlider />
            <SubSlider />
            <NewArrivals></NewArrivals>
            <DealOfTheWeek></DealOfTheWeek>
            <BestSellers />
            <LatestBlogs />


        </>
    )
}

export default Section