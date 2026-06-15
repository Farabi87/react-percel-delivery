
import Banner from '../Banner/Banner';
import Customers from '../Customers/Customers';
import Features from '../Features/Features';
import ServicesSection from '../services/ServicesSection';
import Reviews from '../Reviews/Reviews';


const reviewsPromise = fetch('/reviews.json').then(res => res.json());



const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <ServicesSection></ServicesSection>
            <Customers></Customers>
            <Features></Features>
            <Reviews reviewsPromise={reviewsPromise}></Reviews>





        </div>
    );
};

export default Home;