
import Header from "./components/Header";
import Footer from "./components/Footer/Footer.jsx";
import Home from "./components/Home/Home.jsx";
import ContactForm from "./components/ContactForm/ContactForm.jsx";
import FinanceForm from "./components/Finance/FinanceCard.jsx";



function App() {
    return (
        <div >
            <Header />
            <Home />
            <FinanceForm />
            <ContactForm />
            <Footer />
        </div>
    )
}

export default App;