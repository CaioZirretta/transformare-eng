import { Footer } from "../../components/layout/footer/Footer";
import { Divider } from "../../components/shared/Divider";
import { Project } from "../../components/shared/Project/Project";
import CarrousselImages from "../../utils/CarrousselBarrel";

export function Portfolio() {
	return (
		<section className="px-8 pt-2">
			<h1 className="title my-16">Portfólio</h1>

			<Project title="Projeto Exemplo [1]" images={CarrousselImages} className="lg:mt-0"/>
			<Project title="Projeto Exemplo [2]" images={CarrousselImages} />
			<Project title="Projeto Exemplo [3]" images={CarrousselImages} />

			<Divider color="t-blue" />

			<Footer />
		</section>
	);
}
