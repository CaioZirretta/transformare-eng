import { TextContainer } from "../../shared/TextContainer/TextContainer";
import Images from "../../../assets/img/LayoutImages";
import "./AboutUsSection.css";
import "../Section.css";

export function AboutUsSection() {
    return (
        <section id="aboutus" className="flex flex-col items-center justify-center w-full px-10">
            <div className="text-4xl font-bold w-full flex text-center my-16 justify-center lg:my-20">
                <h2 className="w-full text-t-black title">A Transformare</h2>
            </div>

            <div
                className="aboutus-section-grid lg:w-[60.75%] grid grid-cols-1 grid-rows-4 lg:grid-cols-2 lg:grid-rows-2 title">
                <TextContainer
                    title="Fazendo Diferente"
                    description="Nascida da inconformidade das práticas realizadas nas empresas do ramo,
                                viemos fazer a diferença neste cenário, trazendo mais transparência e
                                qualidade nos serviços e processos."
                    style="blue"
                ></TextContainer>

                <img className="section-image" src={Images.img_conversando} alt=""/>

                <img className="section-image" src={Images.img_socios} alt=""/>

                <TextContainer
                    title="Somos nós"
                    description="União dos engenheiros civis Danilo Martins e
                                Laríssa Brito com o objetivo de transformar
                                sonhos em realidade através de uma gestão
                                clara, objetiva e transparente."
                    style="purple"
                    button
                    redirectUrl="/aboutus"
                    buttonTitle="Saiba mais"
                ></TextContainer>
            </div>
            {/* </div> */}
        </section>
    );
}
