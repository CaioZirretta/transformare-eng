import { Footer } from "../../components/layout/footer/Footer";
import { CategorySurrounding } from "../../components/shared/Category/CategorySurrounding";
import { CategoryTopic } from "../../components/shared/Category/CategoryTopic";
import { Divider } from "../../components/shared/Divider";
import { TextContainer } from "../../components/shared/TextContainer/TextContainer";
import Images from "../../assets/img/LayoutImages";
import "../Page.css";
import "./HowWeDoPage.css";

export function HowWeDoPage() {
    return (
        <section className="px-8 lg:flex lg:flex-col lg: justify-center lg:items-center">
            <h1 className="title pt-16 mb-16">Como fazemos</h1>

            <div className="flex flex-col items-center">
                <div className="lg:w-[61%]">
                    <CategorySurrounding start/>
                    <CategoryTopic
                        number="01"
                        title="Reunião Inicial"
                        description="No primeiro contato explicamos nossa
                                    forma de trabalho e como será
                                    conduzido o processo de
                                    administração e gestão da obra.
                                    Conhecemos o projeto do cliente."
                    />
                    <CategoryTopic
                        number="02"
                        title="Orçamento"
                        description="Realizamos um orçamento com
                                    base no projeto contemplando
                                    materiais, mão de obra e a
                                    administração da obra."
                    />
                    <CategoryTopic
                        number="03"
                        title="Alinhamento"
                        description="Conversamos com os clientes e
                                    organizamos os detalhes e ajustes
                                    iniciais para a execução."
                    />
                    <CategoryTopic
                        number="04"
                        title="Planejamento"
                        description="Todo o processo da execução da
                                    obra será planejado. Elaboração
                                    de cronograma."
                    />
                    <CategoryTopic
                        number="05"
                        title="Gerenciamento da obra"
                        description="Fazemos o gerencialmento e
                                    fiscalização da obra do início ao fim."
                    />
                    <CategoryTopic
                        number="06"
                        title="Entrega da obra"
                        description="Entrega técnica com manual do
                                    proprietário e projeto as built."
                    />
                    <CategorySurrounding end/>
                </div>
            </div>

            <div className="howwedo-grid">
                <TextContainer
                    description="A Transformare possui
                                profissionais parceiros
                                experientes, qualificados e
                                especializados, visando a
                                melhor execução dos serviços."
                    smallDescription
                    style="blue"
                />

                <img className="page-image" loading="lazy" src={Images.img_planejando}/>

                <TextContainer
                    description="Equipe de obra qualificada
                                para acompanhamento diário,
                                gestão da compra de
                                materiais, logística de
                                pessoas, serviços e materiais,
                                elaboração de cronograma
                                físico-financeiro e relatórios
                                de progresso da obra."
                    smallDescription
                    style="purple"
                />

                <img className="page-image" loading="lazy" src={Images.img_mesa_trabalho}/>
            </div>

            <Divider className="sm:w-[61%] px-16" color="t-blue"/>

            <Footer className="w-full"/>
        </section>
    );
}
