import Banner from "./components/Banner"
import Footer from "./components/Footer"
import Header from "./components/Header"
import MovieSection from "./components/MovieSection"
import Newsletter from "./components/Newsletter"

function App() {

  return (
    <>
    <Header></Header>
    <Banner src="./banner/banner-principal-desktop.png" alt="Banner" />
    <MovieSection></MovieSection>
    <Banner src="./banner/banner-combo-desktop.png" alt="Combo" />
    <Newsletter></Newsletter>
    <Footer></Footer>
    </>
  )
}

export default App
