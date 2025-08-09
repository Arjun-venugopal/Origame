
import Header from '@/components/header';
import Footer from '@/components/footer';
import DigitalMarketingPageComponent from './digital-marketing-page';

export default function DigitalMarketingPage() {
    return (
        <div className="bg-background">
            <Header />
            <DigitalMarketingPageComponent />
            <Footer />
        </div>
    );
}
