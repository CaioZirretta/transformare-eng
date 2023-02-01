import { Footer } from "../../components/layout/footer/Footer";
import { Divider } from "../../components/shared/Divider";
import { TextContainer } from "../../components/shared/TextContainer/TextContainer";
import Images from "../../assets/img/LayoutImages";
import "../Page.css";
import "./AboutUsPage.css";

export function AboutUsPage() {
    return (
        <section className="px-8 flex flex-col lg:px-0 lg:mb-24 items-center">
            <h1 className="title my-16">A Transformare</h1>

            <div className="aboutus-grid">
                    <TextContainer
                        description="Linhas que transformam e contam novas histórias."
                        descriptionTextSize="3xl" // Lorem ipsum is placeholder text commonly used in the graphic
                        style="blue"
                        className="page-text-container"
                    />

                    <img className="page-image" loading="lazy" src={Images.img_socios}/>

                    <TextContainer
                        description="A Transformare é uma empresa do
                                    ramo da engenharia, criada em
                                    2022, que presta serviço de
                                    construção e reformas. Tudo
                                    oaconteceu por coincidência
                                    após os sócios, Danilo e Laríssa,
                                    que já se conheciam da
                                    faculdade, se cruzarem
                                    novamente ao trabalharem
                                    juntos numa empresa da área."
                        style="purple"
                        smallDescription
                        className="page-text-container"
                    />

                    <img className="page-image" loading="lazy" src={Images.img_conversando}/>

                <TextContainer
                    description="Nascida da inconformidade das
								práticas realizadas nas empresas
								do ramo, a Transformare vem co o
								intuito de fazer a diferença neste
								cenário, trazendo consigo mais
								transparência e qualidade nos
								seus serviços e processos."
                    smallDescription
                    style="blue"
                    className="page-text-container"
                />

                <img className="page-image" loading="lazy" src={Images.img_capacete}/>

                <TextContainer
                    title="Laríssa Brito"
                    description="26 anos, engenheira civil formada
								pelo Instituto Federal de Santa
								Catarina. Organizada e movida
								pelo constante planejamento,
								acredita que a execução de obras
								pode sim ser sem complicações e
								sem dores de cabeça."
                    style="black"
                    className="page-text-container"
                />

                <img className="page-image" loading="lazy" src={Images.img_larissa}/>

                <TextContainer
                    title="Danilo Martins"
                    description="24 anos, engenheiro civil
								formado pelo Instituto Federal de
								Santa Catarina. Inquieto, movido
								pela paixão de fazer as coisas
								acontecerem, acredita que a
								organização é a base de um
								trabalho bem feito."
                    style="beige"
                    className="page-text-container"
                />

                <img className="page-image" loading="lazy" src={Images.img_danilo}/>
            </div>

            <Divider className="mt-12" color="t-blue"/>

            <Footer/>
        </section>
    );
}
