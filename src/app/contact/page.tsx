import ContactPage from '@/app/contact/contact-page';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function Contact() {
  return (
    <div className="bg-background">
      <Header />
      <ContactPage />
      <Footer />
    </div>
  );
}
