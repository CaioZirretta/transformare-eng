import { Footer } from "../../components/layout/footer/Footer";
import { Divider } from "../../components/shared/Divider";
import { Project } from "../../components/shared/Project/Project";
import { LV, PowerCell, SuperGeeks } from "../../assets/img/CarrousselImages";

export function Portfolio() {
    return (
        <section className="px-8 pt-2">
            <h1 className="title my-16">Portfólio</h1>

            <Project title="Reforma F+L" images={LV} className="lg:mt-0"/>
            <Project title="PowerCell" images={PowerCell}/>
            <Project title="SuperGeeks" images={SuperGeeks}/>

            <Divider color="t-blue"/>

            <Footer/>
        </section>
    );
}
