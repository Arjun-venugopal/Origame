
import Header from '@/components/header';
import Footer from '@/components/footer';
import UxUiDesignPageComponent from './ux-ui-design-page';

export default function UxUiDesignPage() {
    return (
        <div className="bg-background">
            <Header />
            <UxUiDesignPageComponent />
            <Footer />
        </div>
    );
}
