import { Approach, DanielFran, Farah, LV, Nathalia, PowerCell, SuperGeeks } from "../../assets/img/CarrousselImages";
import { Divider, Footer, Project } from "../../components";

export function PortfolioPage() {
    return (
        <section className="px-8 pt-2">
            <h1 className="title my-16">Portfólio</h1>

            <Project title="Reforma F+L" images={LV} className="lg:mt-0"/>
            <Project title="PowerCell" images={PowerCell}/>
            <Project title="SuperGeeks" images={SuperGeeks}/>
            <Project title="Nathalia" images={Nathalia}/>
            <Project title="Daniel e Fran" images={DanielFran}/>
            <Project title="Approach" images={Approach}/>
            {/*<Project title="Farah" images={Farah}/>*/}

            <Divider color="t-blue"/>

            <Footer/>
        </section>
    );
}
