import { Footer } from "../../components/layout/footer/Footer";
import { Divider } from "../../components/shared/Divider";
import { Project } from "../../components/shared/project/Project";
import CarrousselImages from "../../utils/CarrousselBarrel";

export function Portfolio() {
	return (
		<section className="px-8">
			<h1 className="title">A Transformare</h1>

			<Project title="Projeto Exemplo [1]" images={CarrousselImages} />
			<Project title="Projeto Exemplo [2]" images={CarrousselImages} />
			<Project title="Projeto Exemplo [3]" images={CarrousselImages} />

			<Divider color="t-blue" />

			<Footer />
		</section>
	);
}
