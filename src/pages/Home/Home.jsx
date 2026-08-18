import Articals from '../../componenties/Articals/Articals'
import Categories from '../../componenties/Categories/Categories'
import Footer from '../../componenties/Footer/Footer'
import JoinUs from '../../componenties/JoinUs/JoinUs'
import RecentArticals from '../../componenties/RecentArticals/RecentArticals'
import Navbar from './../../componenties/Navbar/Navbar'
import Details from './../../componenties/Details/Details'

export default function Home() {
  return (
    <>
    <Navbar />
    <Details />
    <Articals />
    <Categories />
    <RecentArticals />
    <JoinUs />
    <Footer />
    </>
  )
}
