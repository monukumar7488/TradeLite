import React from 'react'
import Navbar from '../Navbar';
import Hero from './Hero';
import CreateTicket from './CreateTicket';
import Footer from '../Footer';

function SupportPage() {
    return ( 
        <>
            <Navbar></Navbar>
            <Hero></Hero>
            <CreateTicket></CreateTicket>
            <Footer></Footer>
        </>
     );
}

export default SupportPage;