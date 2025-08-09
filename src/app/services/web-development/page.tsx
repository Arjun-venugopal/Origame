
import Header from '@/components/header';
import Footer from '@/components/footer';
import WebDevelopmentPageComponent from './web-development-page';

export default function WebDevelopmentPage() {
    return (
        <div className="bg-background">
            <Header />
            <WebDevelopmentPageComponent />
            <Footer />
        </div>
    );
}
