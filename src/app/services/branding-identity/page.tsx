
import Header from '@/components/header';
import Footer from '@/components/footer';
import BrandingIdentityPageComponent from './branding-identity-page';

export default function BrandingIdentityPage() {
    return (
        <div className="bg-background">
            <Header />
            <BrandingIdentityPageComponent />
            <Footer />
        </div>
    );
}
