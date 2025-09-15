import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{
            backgroundColor: '#222',
            color: '#fff',
            textAlign: 'center',
            padding: '1rem 0',
            marginTop: '2rem'
        }}>
            <div>
                &copy; {new Date().getFullYear()} Jewelry Shop. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;