import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CallButton from './CallButton';

// eslint-disable-next-line react/prop-types
const Layout = ({ children }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <main style={{ flex: 1 }}>{children}</main>
            <Footer />
            <WhatsAppButton />
            <CallButton />
        </div>
    );
};

export default Layout;
