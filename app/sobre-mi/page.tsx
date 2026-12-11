import React from 'react';
import type { Metadata } from 'next';
import Introduction from '@/components/sobre-mi/introduction';
import Proyectos from '@/components/sobre-mi/proyectos';
import Experience from '@/components/sobre-mi/experience';
import WorkExperience from '@/components/sobre-mi/work-experience';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import NavbarAboutMe from '@/components/sobre-mi/navbar-aboutme';
import SobreMi from '@/components/sobre-mi/sobre-mi';
import Educacion from '@/components/sobre-mi/educacion';
import Habilidades from '@/components/sobre-mi/habilidades';
import { baseOpenGraph } from '@/lib/seo';

const description =
    'Conoce mi trayectoria como profesional de Ingeniería de Sistemas: experiencia laboral en integración de plataformas y desarrollo de software, stack técnico, educación y proyectos personales.';

export const metadata: Metadata = {
    title: 'Sobre Mí',
    description,
    alternates: {
        canonical: '/sobre-mi',
    },
    openGraph: {
        ...baseOpenGraph,
        type: 'profile',
        url: '/sobre-mi',
        title: 'Sobre Mí | Jhon Orozco',
        description,
    },
};

export default function Maintenance() {
    return (
        <main className='pb-40'>
            <NavbarAboutMe />
            <Introduction />
            <SobreMi />
            <WorkExperience />
            <Habilidades />
            <Experience />
            <Proyectos />
            <Educacion />
            <Contact />
            <Footer />
        </main>
    );
}